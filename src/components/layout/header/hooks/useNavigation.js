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

  const handleNavbarContentState = useCallback((item) => {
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
  }, [isDomainOpen, isCloudOpen, isHostingOpen, isContactOpen, closeAll]);

  const handleOutsideClick = useCallback((e) => {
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
  }, [closeAll]);

  const updatePreviousOrder = useCallback(() => {
    setPreviousOrder(currentOrder);
  }, [currentOrder]);

  // Handle body overflow
  useEffect(() => {
    const body = document.querySelector("body");
    if (isCloudOpen || isDomainOpen || isHostingOpen || isContactOpen) {
      body.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
    }
  }, [isCloudOpen, isDomainOpen, isHostingOpen, isContactOpen]);

  // Handle outside click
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
