import { setupFirebase, addFace, addAttendance, listenFaces, listenAttendance } from './firebase.js';
import { loadModels, detectFace, detectFaces } from './faceService.js';
import { showToast, updateAttendanceLogUI, setLoading, setAttendanceStatus } from './ui.js';

let faceMatcher = null;
let labeledFaceDescriptors = [];
let isAttendanceActive = false;
let attendanceInterval = null;

async function init() {
  try {
    setLoading(true, 'Loading models...');
    await loadModels();
    setLoading(true, 'Connecting to Firebase...');
    await setupFirebase(onFacesUpdate, onAttendanceUpdate);
    setLoading(false);
  } catch (err) {
    console.error(err);
    showToast('Initialization failed', true);
  }
}

function onFacesUpdate(faces) {
  labeledFaceDescriptors = faces;
  if (faces.length > 0) {
    faceMatcher = new faceapi.FaceMatcher(faces, 0.6);
  } else {
    faceMatcher = null;
  }
}

function onAttendanceUpdate(logEntries) {
  updateAttendanceLogUI(logEntries);
}

document.addEventListener('DOMContentLoaded', () => {
  init();

  // Start camera for both video elements
  async function startCamera(videoElementId) {
    const video = document.getElementById(videoElementId);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        await video.play();
      } catch (err) {
        showToast('Camera access denied or unavailable', true);
        console.error('Camera error:', err);
      }
    } else {
      showToast('Camera not supported in this browser', true);
    }
  }
  startCamera('register-video');
  startCamera('attendance-video');

  document.getElementById('register-button')?.addEventListener('click', async () => {
    const nameInput = document.getElementById('name');
    const name = nameInput.value.trim();
    if (!name) return showToast('Please enter a name', true);
    const video = document.getElementById('register-video');
    const detection = await detectFace(video);
    if (!detection) return showToast('No face detected', true);
    await addFace(name, detection.descriptor);
    nameInput.value = '';
  });
  document.getElementById('attendance-button')?.addEventListener('click', toggleAttendance);
});

function toggleAttendance() {
  isAttendanceActive = !isAttendanceActive;
  setAttendanceStatus(isAttendanceActive);
  if (isAttendanceActive) {
    const video = document.getElementById('attendance-video');
    const canvas = document.getElementById('attendance-canvas');
    const recentlyMarked = new Set();
    attendanceInterval = setInterval(async () => {
      const detections = await detectFaces(video);
      const results = detections.map(d => faceMatcher.findBestMatch(d.descriptor));
      results.forEach(async (result, i) => {
        if (result.label !== 'unknown' && !recentlyMarked.has(result.label)) {
          recentlyMarked.add(result.label);
          setTimeout(() => recentlyMarked.delete(result.label), 5 * 60 * 1000);
          await addAttendance(result.label);
          showToast(`Attendance marked for ${result.label}`);
        }
      });
    }, 500);
  } else {
    clearInterval(attendanceInterval);
  }
}