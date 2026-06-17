import { useCallback, useEffect, useRef, useState } from "react";

export const useNavigation = () => {
  const [isDomainOpen, setIsDomainOpen] = useState(false);
  const [isHostingOpen, setIsHostingOpen] = useState(false);
  const [isCloudOpen, setIsCloudOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [previousOrder, setPreviousOrder] = useState(0);
  const [currentOrder, setCurrentOrder] = useState(0);

  const buttonRef = useRef(false);
  const focusRef = useRef(null);
  const megamenuRef = useRef(null);
  const mainLinksRef = useRef(null);
  const sideLinksRef = useRef(null);

  const closeAll = useCallback(() => {
    buttonRef.current = false;
    setVisible(false);
    setIsCloudOpen(false);
    setIsHostingOpen(false);
    setIsDomainOpen(false);
    setIsContactOpen(false);
  }, []);

  const handleNavbarContentState = useCallback(
    (item) => {
      if (!isDomainOpen && !isCloudOpen && !isHostingOpen && !isContactOpen) {
        buttonRef.current = true;
      }

      if (item === "domain") {
        setIsDomainOpen((prev) => !prev);
        setVisible(true);
        if (isDomainOpen) {
          buttonRef.current = false;
          setVisible(false);
        }
        setIsCloudOpen(false);
        setIsHostingOpen(false);
        setIsContactOpen(false);
      } else if (item === "hosting") {
        setIsHostingOpen((prev) => !prev);
        setVisible(true);
        if (isHostingOpen) {
          buttonRef.current = false;
          setVisible(false);
        }
        setIsCloudOpen(false);
        setIsDomainOpen(false);
        setIsContactOpen(false);
      } else if (item === "cloud") {
        setIsCloudOpen((prev) => !prev);
        setVisible(true);
        if (isCloudOpen) {
          buttonRef.current = false;
          setVisible(false);
        }
        setIsHostingOpen(false);
        setIsDomainOpen(false);
        setIsContactOpen(false);
      } else if (item === "contact") {
        setIsContactOpen((prev) => !prev);
        setVisible(true);
        if (isContactOpen) {
          buttonRef.current = false;
          setVisible(false);
        }
        setIsCloudOpen(false);
        setIsHostingOpen(false);
        setIsDomainOpen(false);
      } else if (item === "child") {
        closeAll();
      }
    },
    [isDomainOpen, isCloudOpen, isHostingOpen, isContactOpen, closeAll]
  );

  const handleOutsideClick = useCallback(
    (e) => {
      if (
        mainLinksRef.current &&
        !mainLinksRef.current.contains(e.target) &&
        sideLinksRef.current &&
        !megamenuRef.current?.contains(e.target) &&
        !sideLinksRef.current.contains(e.target) &&
        focusRef.current &&
        !focusRef.current.contains(e.target)
      ) {
        closeAll();
      }
    },
    [closeAll]
  );

  // Close navbar when scrolling outside the megamenu
  const handleScroll = useCallback(
    (e) => {
      // Only act if at least one menu is open
      const isOpen = isCloudOpen || isDomainOpen || isHostingOpen || isContactOpen;
      if (!isOpen) return;

      // If the scroll target is inside the megamenu, allow it without closing
      const target = e.target;
      if (megamenuRef.current && megamenuRef.current.contains(target)) {
        return;
      }

      // Otherwise, close everything
      closeAll();
    },
    [isCloudOpen, isDomainOpen, isHostingOpen, isContactOpen, closeAll]
  );

  const updatePreviousOrder = useCallback(() => {
    setPreviousOrder(currentOrder);
  }, [currentOrder]);

  // Attach scroll listener on mount
  useEffect(() => {
    window.addEventListener("scroll", handleScroll, true); // capture phase to catch all scroll events
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [handleScroll]);

  // Attach outside click listener (kept from original)
  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [handleOutsideClick]);

  return {
    isDomainOpen,
    isHostingOpen,
    isCloudOpen,
    isContactOpen,
    visible,
    previousOrder,
    currentOrder,
    setCurrentOrder,
    buttonRef,
    focusRef,
    megamenuRef,
    mainLinksRef,
    sideLinksRef,
    handleNavbarContentState,
    updatePreviousOrder,
  };
};