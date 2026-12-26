const CURRENT_VERSION_CODE = 6;

const UPDATE_MANIFEST_URL =
  "https://raw.githubusercontent.com/shettyprathamp/Project-Atlas/main/update.json";

export async function checkForUpdate() {
  try {
    const response = await fetch(
      `${UPDATE_MANIFEST_URL}?t=${Date.now()}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    const update = await response.json();

    if (
      !update ||
      !update.version ||
      !update.versionCode ||
      !update.apkUrl
    ) {
      return null;
    }

    if (Number(update.versionCode) <= CURRENT_VERSION_CODE) {
      return null;
    }

    return {
      version: String(update.version),
      versionCode: Number(update.versionCode),
      apkUrl: String(update.apkUrl),
      releaseNotes: update.releaseNotes
        ? String(update.releaseNotes)
        : "A new version of Project Atlas is available.",
    };
  } catch (error) {
    console.error("Atlas update check failed:", error);
    return null;
  }
}