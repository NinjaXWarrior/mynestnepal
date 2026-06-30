"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AuthButtons from "./components/AuthButtons";
import MegaMenu from "./components/MegaMenu";
import NavLinks from "./components/NavLinks";
import { getThemeColors } from "./config/themeConfig";
import { useNavigation } from "./hooks/useNavigation";

const DesktopNav = ({
  desktopNavTextClassName = "text-[#353535]",
  desktopNavHoverClassName = "hover:text-black",
  onMenuOpenChange,
}) => {
  const [mounted, setMounted] = useState(false);
  // const { offerBarHeight } = useContext(OfferContexts);
  const pathname = usePathname();
  
  const {
    isDomainOpen,
    isHostingOpen,
    isCloudOpen,
    visible,
    previousOrder,
    setCurrentOrder,
    buttonRef,
    focusRef,
    megamenuRef,
    mainLinksRef,
    sideLinksRef,
    handleNavbarContentState,
    updatePreviousOrder,
  } = useNavigation();

  const {
    buttonBg,
    dropdownBg,
    dropdownBorder,
    dropdownDescColor,
    dropdownHoverBorder,
    secondaryButtonBg
  } = getThemeColors(pathname);

  const activeKey = isDomainOpen ? "domain" : isHostingOpen ? "hosting" : isCloudOpen ? "cloud" : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    onMenuOpenChange?.(visible);
  }, [visible, onMenuOpenChange]);


  return (
    <div
      className="items-center justify-end lg:justify-between flex w-full"
      ref={sideLinksRef}
    >
      <NavLinks
        desktopNavTextClassName={desktopNavTextClassName}
        desktopNavHoverClassName={desktopNavHoverClassName}
        updatePreviousOrder={updatePreviousOrder}
        handleNavbarContentState={handleNavbarContentState}
        setCurrentOrder={setCurrentOrder}
        mainLinksRef={mainLinksRef}
        activeKey={activeKey}
        isMenuOpen={visible}
      />

      <div ref={focusRef} className="z-50!">
        <MegaMenu
          visible={visible}
          megamenuRef={megamenuRef}
          // offerBarHeight={offerBarHeight}
          currentDropdownBg={dropdownBg}
          currentDropdownBorder={dropdownBorder}
          isDomainOpen={isDomainOpen}
          isHostingOpen={isHostingOpen}
          isCloudOpen={isCloudOpen}
          buttonRef={buttonRef}
          previousOrder={previousOrder}
          handleNavbarContentState={handleNavbarContentState}
          currentDropdownDescColor={dropdownDescColor}
          currentDropdownHoverBorder={dropdownHoverBorder}
           desktopNavTextClassName={desktopNavTextClassName}
        />
      </div>

      <AuthButtons
        desktopNavTextClassName={desktopNavTextClassName}
        desktopNavHoverClassName={desktopNavHoverClassName}
        currentButtonBg={buttonBg}
        secondaryButtonBg={secondaryButtonBg}
        isMenuOpen={visible}
      />
    </div>
  );
};

export default DesktopNav;
