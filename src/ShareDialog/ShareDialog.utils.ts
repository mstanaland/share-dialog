function getEncodedUrl() {
  return encodeURIComponent(window.location.href);
}

function createLink(href: string) {
  const link = document.createElement("a");
  link.href = href;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function onSMSClick() {
  const url = getEncodedUrl();
  createLink(`sms:?body=${url}`);
}

export function onMailClick() {
  const url = getEncodedUrl();
  createLink(`mailto:?body=${url}`);
}

export function onCopyClick() {
  // In this case, we don't encode the URL because otherwise the user will see a URL with encoded characters like %2F instead of /
  navigator.clipboard.writeText(window.location.href);
}

export async function onMoreOptionsClick() {
  if (navigator.share) {
    try {
      await navigator.share({
        title: document.title,
        url: window.location.href,
      });
    } catch (error) {
      // User cancelled the share or an error occurred
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Error sharing:", error);
      }
    }
  } else {
    // Fallback for browsers that don't support the Web Share API
    console.log("Web Share API not supported");
    alert("Sharing is not supported on this browser");
  }
}

export function hasNavigatorShare() {
  return navigator.share !== undefined;
}
