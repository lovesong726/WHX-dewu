/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

const whx_chatWelcome = '你好，我是得物 AI 导购「小得」～ 可以帮你挑礼物、选包包、看球鞋。告诉我预算和场景，我来帮你挑。';

let whx_chatMessages = whx_storageGet('whx_chatMessages', []);
let whx_chatPending = false;

function whx_chatScroll() {
  const whx_list = document.getElementById('whx_chatList');
  whx_list.scrollTop = whx_list.scrollHeight;
}

function whx_chatBubble(whx_item) {
  const whx_row = document.createElement('div');
  whx_row.className = 'whx_msg ' + (whx_item.role === 'user' ? 'whx_msg--user' : 'whx_msg--ai') +
    (whx_item.whx_error ? ' whx_msg--error' : '');

  const whx_avatar = document.createElement('span');
  whx_avatar.className = 'whx_msg__avatar';
  whx_avatar.textContent = whx_item.role === 'user' ? '我' : 'AI';

  const whx_bubble = document.createElement('p');
  whx_bubble.className = 'whx_msg__bubble';
  whx_bubble.textContent = whx_item.content;

  whx_row.appendChild(whx_avatar);
  whx_row.appendChild(whx_bubble);
  return whx_row;
}

function whx_chatRender() {
  const whx_list = document.getElementById('whx_chatList');
  whx_list.innerHTML = '';

  if (!whx_chatMessages.length) {
    whx_chatMessages = [{ role: 'assistant', content: whx_chatWelcome }];
  }

  whx_chatMessages.forEach(function (whx_item) {
    whx_list.appendChild(whx_chatBubble(whx_item));
  });

  whx_chatScroll();
}

function whx_chatSave() {
  whx_storageSet('whx_chatMessages', whx_chatMessages.slice(-30));
}

function whx_chatShowTyping() {
  const whx_list = document.getElementById('whx_chatList');
  const whx_row = document.createElement('div');
  whx_row.className = 'whx_msg whx_msg--ai';
  whx_row.id = 'whx_chatTyping';
  whx_row.innerHTML = '<span class="whx_msg__avatar">AI</span>' +
    '<span class="whx_msg__bubble"><span class="whx_typing"><span></span><span></span><span></span></span></span>';
  whx_list.appendChild(whx_row);
  whx_chatScroll();
}

function whx_chatHideTyping() {
  const whx_typing = document.getElementById('whx_chatTyping');
  if (whx_typing) {
    whx_typing.remove();
  }
}

async function whx_chatSendMessage(whx_text) {
  const whx_textValue = (whx_text || '').trim();
  if (!whx_textValue || whx_chatPending) {
    return;
  }

  whx_chatPending = true;
  document.getElementById('whx_chatSend').disabled = true;
  document.getElementById('whx_chatInput').value = '';

  whx_chatMessages.push({ role: 'user', content: whx_textValue });
  whx_chatSave();
  whx_chatRender();
  whx_chatShowTyping();

  const whx_history = whx_chatMessages.slice(-7, -1).map(function (whx_item) {
    return { role: whx_item.role, content: whx_item.content };
  });

  try {
    const whx_data = await whx_apiPost('/chat', {
      message: whx_textValue,
      history: whx_history
    });
    whx_chatHideTyping();
    whx_chatMessages.push({ role: 'assistant', content: whx_data.whx_reply });
    whx_chatSave();
    whx_chatRender();
  } catch (whx_error) {
    console.error('AI 导购调用失败：', whx_error);
    whx_chatHideTyping();
    whx_chatMessages.push({
      role: 'assistant',
      content: '抱歉，我刚刚走神了，请稍后再试一次。',
      whx_error: true
    });
    whx_chatRender();
    whx_toast('AI 服务暂不可用，请稍后重试');
  } finally {
    whx_chatPending = false;
    document.getElementById('whx_chatSend').disabled = false;
  }
}

function whx_bindChatEvents() {
  document.getElementById('whx_chatSend').addEventListener('click', function () {
    whx_chatSendMessage(document.getElementById('whx_chatInput').value);
  });

  document.getElementById('whx_chatInput').addEventListener('keydown', function (whx_event) {
    if (whx_event.key === 'Enter') {
      whx_chatSendMessage(whx_event.currentTarget.value);
    }
  });

  document.getElementById('whx_chatSuggest').addEventListener('click', function (whx_event) {
    const whx_btn = whx_event.target.closest('[data-whx-prompt]');
    if (!whx_btn) {
      return;
    }
    whx_chatSendMessage(whx_btn.getAttribute('data-whx-prompt'));
  });

  document.getElementById('whx_chatClear').addEventListener('click', function () {
    whx_chatMessages = [{ role: 'assistant', content: whx_chatWelcome }];
    whx_chatSave();
    whx_chatRender();
    whx_toast('已清空对话');
  });

  document.getElementById('whx_chatBack').addEventListener('click', function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'explore.html';
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  whx_chatRender();
  whx_bindChatEvents();
  whx_chatScroll();
});
