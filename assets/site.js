(() => {
  const userAgent = navigator.userAgent || ''
  const platform = navigator.userAgentData?.platform || navigator.platform || ''
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)
  const isMac = !mobile && (/Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(userAgent))
  const isWindows = /Win/i.test(platform) || /Windows/i.test(userAgent)
  const os = isMac ? 'mac' : isWindows ? 'windows' : ''

  if (os) {
    const card = document.querySelector(`.download-card[data-os="${os}"]`)
    if (card) card.classList.add('is-current')
    const hint = document.getElementById('platform-hint')
    if (hint) {
      hint.hidden = false
      hint.textContent = os === 'mac'
        ? '检测到你正在使用 macOS：推荐下载 macOS 安装包。'
        : '检测到你正在使用 Windows：推荐下载 Windows 安装包。'
    }
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall back for contexts where the async clipboard API is unavailable.
    }
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    let copied = false
    try {
      copied = document.execCommand('copy')
    } catch {
      copied = false
    }
    textarea.remove()
    return copied
  }

  document.querySelectorAll('[data-copy-target]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = document.getElementById(button.dataset.copyTarget || '')
      const value = (target?.textContent || '').trim()
      if (!value || value.includes('正在')) return
      const original = button.textContent
      const copied = await copyText(value)
      button.textContent = copied ? '已复制' : '复制失败'
      window.setTimeout(() => {
        button.textContent = original
      }, 1600)
    })
  })
})()
