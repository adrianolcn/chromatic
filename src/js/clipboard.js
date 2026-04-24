(function () {
  const Chromatic = (window.Chromatic = window.Chromatic || {});

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      console.warn("Clipboard API unavailable, falling back.", error);
    }

    const fallbackInput = document.createElement("textarea");
    fallbackInput.value = text;
    fallbackInput.setAttribute("readonly", "readonly");
    fallbackInput.style.position = "fixed";
    fallbackInput.style.top = "-9999px";
    document.body.appendChild(fallbackInput);
    fallbackInput.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    document.body.removeChild(fallbackInput);
    return copied;
  }

  Chromatic.clipboard = {
    copyText
  };
})();
