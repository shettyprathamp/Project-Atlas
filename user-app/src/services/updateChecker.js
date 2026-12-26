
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
      throw new Error(`Update server returned ${response.status}`);
    }

    const update = await response.json();

    if (
      !update ||
      !update.version ||
      !Number.isInteger(Number(update.versionCode)) ||
      !update.apkUrl
    ) {
      return null;
    }

    const versionCode = Number(update.versionCode);

    if (versionCode <= CURRENT_VERSION_CODE) {
      return null;
    }

    const apkUrl = new URL(update.apkUrl);

    if (
      apkUrl.protocol !== "https:" ||
      apkUrl.hostname !== "github.com"
    ) {
      return null;
    }

    return {
      version: String(update.version),
      versionCode,
      apkUrl: apkUrl.href,
      releaseNotes: String(
        update.releaseNotes ||
        "A new version of Project Atlas is available."
      ),
    };
  } catch (error) {
    console.error("Atlas update check failed:", error);
    return null;
  }
}
