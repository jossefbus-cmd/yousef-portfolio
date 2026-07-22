import type { CinematicDirectionProfile } from "../domain/CinematicDirectionProfile";

export const cinematicDirectionProfiles: Record<"rtl" | "ltr", CinematicDirectionProfile> = {
  rtl: {
    cameraFollowX: 122,
    cameraFollowY: 94,
    cameraYaw: -7,
    cameraBank: -0.16,
    logoDockX: -33,
    logoDockRotate: 10,
    titleEnterX: 18,
    titleExitX: -24,
    stackFromX: 46,
    stackToX: -32,
    stackFromYaw: -18,
    stackToYaw: 16,
  },
  ltr: {
    cameraFollowX: 108,
    cameraFollowY: 86,
    cameraYaw: 7,
    cameraBank: 0.16,
    logoDockX: 33,
    logoDockRotate: -10,
    titleEnterX: -18,
    titleExitX: 24,
    stackFromX: -46,
    stackToX: 32,
    stackFromYaw: 18,
    stackToYaw: -16,
  },
};
