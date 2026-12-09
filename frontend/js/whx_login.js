/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

let whx_loginMode = 'phone';

/* 课程演示：仅该手机号允许登录 */
const whx_allowedPhone = '18949049609';

function whx_isPasswordMode() {
  return whx_loginMode === 'password';
}

function whx_checkLoginReady() {
  const whx_phone = document.getElementById('whx_phoneInput').value.trim();
  const whx_password = document.getElementById('whx_passwordInput').value;
  const whx_agreed = document.getElementById('whx_agreeCheckbox').checked;
  const whx_validPhone = /^1[3-9]\d{9}$/.test(whx_phone);
  const whx_validPassword = !whx_isPasswordMode() || (whx_password.length >= 6 && whx_password.length <= 20);
  const whx_ready = whx_validPhone && whx_validPassword && whx_agreed;
  const whx_btn = document.getElementById('whx_loginBtn');

  whx_btn.disabled = !whx_ready;
  whx_btn.classList.toggle('whx_loginBtn--ready', whx_ready);

  return {
    whx_validPhone: whx_validPhone,
    whx_validPassword: whx_validPassword,
    whx_agreed: whx_agreed,
    whx_phone: whx_phone,
    whx_password: whx_password
  };
}

function whx_showFormError(whx_message) {
  const whx_error = document.getElementById('whx_formError');
  whx_error.textContent = whx_message;
  whx_error.classList.toggle('whx_formError--show', !!whx_message);
  document.getElementById('whx_phoneRow').classList.toggle('whx_phoneRow--error', !!whx_message);
  document.getElementById('whx_passwordRow').classList.toggle('whx_phoneRow--error', !!whx_message);
}

function whx_applyLoginMode(whx_mode) {
  whx_loginMode = whx_mode;
  const whx_passwordMode = whx_isPasswordMode();

  document.getElementById('whx_loginTitle').textContent = whx_passwordMode ? '手机号密码登录' : '手机号登录';
  document.getElementById('whx_loginSub').textContent = whx_passwordMode ? '使用已注册的手机号与密码登录' : '未注册手机号将自动注册';
  document.getElementById('whx_passwordRow').hidden = !whx_passwordMode;
  document.getElementById('whx_loginBtn').textContent = whx_passwordMode ? '登 录' : '验证并登录';
  document.getElementById('whx_modeToggle').textContent = whx_passwordMode ? '验证码登录' : '密码登录';
  document.getElementById('whx_loginDemo').hidden = !whx_passwordMode;
  whx_showFormError('');
  whx_checkLoginReady();
}

function whx_saveLogin(whx_data) {
  whx_storageSet('whx_userToken', whx_data.whx_token);
  whx_storageSet('whx_user', whx_data.whx_user);
  console.log('登录成功：', whx_data.whx_user);
  whx_toast('登录成功');
  setTimeout(function () {
    window.location.href = 'home.html';
  }, 650);
}

function whx_bindLoginEvents() {
  const whx_phoneInput = document.getElementById('whx_phoneInput');
  const whx_passwordInput = document.getElementById('whx_passwordInput');

  whx_phoneInput.addEventListener('input', function () {
    whx_phoneInput.value = whx_phoneInput.value.replace(/\D/g, '').slice(0, 11);
    whx_showFormError('');
    whx_checkLoginReady();
  });

  whx_passwordInput.addEventListener('input', function () {
    whx_showFormError('');
    whx_checkLoginReady();
  });

  [whx_phoneInput, whx_passwordInput].forEach(function (whx_input) {
    whx_input.addEventListener('focus', function () {
      whx_input.closest('.whx_phoneRow').classList.add('whx_phoneRow--focus');
    });
    whx_input.addEventListener('blur', function () {
      whx_input.closest('.whx_phoneRow').classList.remove('whx_phoneRow--focus');
    });
  });

  document.getElementById('whx_eyeBtn').addEventListener('click', function () {
    const whx_isHidden = whx_passwordInput.type === 'password';
    whx_passwordInput.type = whx_isHidden ? 'text' : 'password';
    this.textContent = whx_isHidden ? '隐藏' : '显示';
  });

  document.getElementById('whx_agreeCheckbox').addEventListener('change', whx_checkLoginReady);

  document.getElementById('whx_modeToggle').addEventListener('click', function () {
    whx_applyLoginMode(whx_isPasswordMode() ? 'phone' : 'password');
    if (!whx_isPasswordMode()) {
      whx_phoneInput.focus();
    }
  });

  document.getElementById('whx_loginForm').addEventListener('submit', async function (whx_event) {
    whx_event.preventDefault();
    const whx_state = whx_checkLoginReady();

    if (!whx_state.whx_phone) {
      whx_showFormError('请输入手机号');
      whx_phoneInput.focus();
      return;
    }

    if (!whx_state.whx_validPhone) {
      whx_showFormError('请输入正确的 11 位手机号');
      whx_phoneInput.focus();
      return;
    }

    if (whx_state.whx_phone !== whx_allowedPhone) {
      whx_showFormError('该手机号无法登录，请使用 18949049609');
      whx_phoneInput.focus();
      return;
    }

    if (whx_isPasswordMode() && !whx_state.whx_validPassword) {
      whx_showFormError('密码长度需为 6-20 位');
      whx_passwordInput.focus();
      return;
    }

    if (!whx_state.whx_agreed) {
      whx_toast('请先阅读并同意相关协议');
      return;
    }

    const whx_btn = document.getElementById('whx_loginBtn');
    whx_btn.disabled = true;
    whx_btn.textContent = '登录中…';

    try {
      const whx_data = whx_isPasswordMode()
        ? await whx_apiPost('/login', { phone: whx_state.whx_phone, password: whx_state.whx_password })
        : await whx_apiPost('/login/phone', { phone: whx_state.whx_phone });
      whx_saveLogin(whx_data);
    } catch (whx_error) {
      console.error('登录失败：', whx_error);
      whx_showFormError(whx_error.message);
      whx_toast(whx_error.message);
      whx_btn.disabled = false;
      whx_btn.textContent = whx_isPasswordMode() ? '登 录' : '验证并登录';
    }
  });

  document.getElementById('whx_loginClose').addEventListener('click', function () {
    whx_clearLoginState();
    window.location.href = 'home.html';
  });

  document.getElementById('whx_loginHelp').addEventListener('click', function () {
    whx_toast('如遇登录问题，请联系在线客服');
  });

  document.getElementById('whx_phoneHelp').addEventListener('click', function () {
    whx_toast('请更换手机号或联系在线客服');
  });

  document.querySelectorAll('[data-whx-login]').forEach(function (whx_btn) {
    whx_btn.addEventListener('click', function () {
      whx_toast(whx_btn.getAttribute('data-whx-login') + '登录暂未开放，请使用手机号登录');
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  const whx_phoneInput = document.getElementById('whx_phoneInput');

  /* 进入登录页即视为未登录：清除旧登录态，只有成功登录后才重新写入 */
  whx_clearLoginState();

  /* 演示号码预填，可修改；仅允许使用 whx_allowedPhone 登录 */
  whx_phoneInput.value = whx_allowedPhone;
  document.getElementById('whx_agreeCheckbox').checked = true;

  whx_bindLoginEvents();
  whx_applyLoginMode('phone');
});
