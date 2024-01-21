const onWheelSlider = (e, ref) => {
  if (!ref.current) return;

  if (e.deltaX > 20) {
    ref.current.slickNext();
  } else if (e.deltaX < -20) {
    ref.current.slickPrev();
  }
};

export default onWheelSlider;