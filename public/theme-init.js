;(function () {
  var theme = 'system'

  try {
    var stored = localStorage.getItem('campuscore-theme')

    if (
      stored === 'light' ||
      stored === 'dark' ||
      stored === 'system'
    ) {
      theme = stored
    }
  } catch {
    // Use system preference when storage is unavailable.
  }

  var resolved =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme

  document.documentElement.classList.remove('light', 'dark')
  document.documentElement.classList.add(resolved)
  document.documentElement.style.colorScheme = resolved
})()