function focusEmergency() {
  if (location.hash === '#emergency') {
    document.getElementById('emergency').focus({preventScroll: true});
  }
}

focusEmergency();
window.addEventListener('hashchange', focusEmergency);
