/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

let whx_history = whx_storageGet('whx_searchHistory', whx_defaultHistory.slice());
let whx_historyOpen = false;
let whx_suggestionWords = [];
let whx_searchSeq = 0;
let whx_inputTimer = null;

function whx_renderHistory() {
  const whx_listBox = document.getElementById('whx_historyList');
  const whx_showList = whx_historyOpen ? whx_history : whx_history.slice(0, 6);

  if (!whx_showList.length) {
    whx_listBox.innerHTML = '<p style="font-size:12px;color:#bbb;">暂无搜索历史</p>';
    return;
  }

  whx_listBox.innerHTML = whx_showList.map(function (whx_word) {
    return '<button class="whx_chip" data-whx-word="' + whx_word + '">' + whx_word + '</button>';
  }).join('') +
    '<button class="whx_expandBtn' + (whx_historyOpen ? ' whx_expandBtn--up' : '') + '" data-whx-expand="1" aria-label="展开更多历史记录">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>' +
    '</button>';

  whx_listBox.classList.toggle('whx_chipList--open', whx_historyOpen);
}

function whx_renderSuggestions() {
  const whx_grid = document.getElementById('whx_suggestGrid');
  whx_grid.innerHTML = whx_suggestionWords.map(function (whx_word) {
    return '<button class="whx_suggestGrid__item" data-whx-word="' + whx_word + '">' + whx_word + '</button>';
  }).join('');
}

function whx_buildHotListHtml(whx_data) {
  return whx_data.map(function (whx_item) {
    const whx_rankClass = whx_item.whx_rank <= 3 ? ' whx_hotItem__rank--' + whx_item.whx_rank : '';
    const whx_tagClass = whx_item.whx_tag === '新品' ? ' whx_hotItem__tag--blue' : (whx_item.whx_tag === '潮' ? ' whx_hotItem__tag--teal' : '');
    return '<li><button class="whx_hotItem" data-whx-hot="' + whx_item.whx_text + '">' +
      '<span class="whx_hotItem__rank' + whx_rankClass + '">' + whx_item.whx_rank + '</span>' +
      '<span class="whx_hotItem__text">' + whx_item.whx_text + '</span>' +
      (whx_item.whx_tag ? '<span class="whx_hotItem__tag' + whx_tagClass + '">' + whx_item.whx_tag + '</span>' : '') +
    '</button></li>';
  }).join('');
}

function whx_renderHotLists(whx_data) {
  document.getElementById('whx_hotList').innerHTML = whx_buildHotListHtml(whx_data.whx_hotList || []);
  document.getElementById('whx_activityList').innerHTML = whx_buildHotListHtml(whx_data.whx_activityList || []);
}

async function whx_fetchSearch(whx_keyword) {
  return whx_apiGet('/search?keyword=' + encodeURIComponent(whx_keyword));
}

async function whx_renderSuggestPanel() {
  const whx_panel = document.getElementById('whx_suggestPanel');
  const whx_keyword = document.getElementById('whx_searchInput').value.trim();

  if (!whx_keyword) {
    whx_panel.classList.remove('whx_suggestPanel--show');
    whx_panel.innerHTML = '';
    return;
  }

  const whx_seq = ++whx_searchSeq;
  try {
    const whx_data = await whx_fetchSearch(whx_keyword);
    if (whx_seq !== whx_searchSeq) {
      return;
    }

    const whx_matches = whx_data.whx_list.slice(0, 8);
    if (!whx_matches.length) {
      whx_panel.classList.remove('whx_suggestPanel--show');
      whx_panel.innerHTML = '';
      return;
    }

    whx_panel.innerHTML = whx_matches.map(function (whx_item) {
      return '<a class="whx_suggestItem" href="detail.html?id=' + whx_item.whx_id + '">' +
        '<img class="whx_img" src="' + whx_item.whx_image + '" alt="' + whx_item.whx_title + '">' +
        '<span class="whx_suggestItem__text">' + whx_item.whx_title + '</span>' +
        (whx_item.whx_price ? '<span class="whx_suggestItem__price">¥' + whx_item.whx_price + '</span>' : '') +
      '</a>';
    }).join('');

    whx_panel.classList.add('whx_suggestPanel--show');
    whx_initImages();
  } catch (whx_error) {
    console.error('搜索建议获取失败：', whx_error);
    whx_panel.classList.remove('whx_suggestPanel--show');
  }
}

function whx_saveHistory(whx_keyword) {
  whx_history = whx_history.filter(function (whx_word) {
    return whx_word !== whx_keyword;
  });
  whx_history.unshift(whx_keyword);
  whx_history = whx_history.slice(0, 12);
  whx_storageSet('whx_searchHistory', whx_history);
  whx_renderHistory();
}

async function whx_doSearch(whx_keyword) {
  const whx_word = (whx_keyword || '').trim();
  if (!whx_word) {
    whx_toast('请输入搜索内容');
    return;
  }

  document.getElementById('whx_searchInput').value = whx_word;
  document.getElementById('whx_suggestPanel').classList.remove('whx_suggestPanel--show');
  document.getElementById('whx_discovery').hidden = true;
  document.getElementById('whx_results').hidden = false;
  whx_saveHistory(whx_word);
  await whx_renderResults(whx_word);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  console.log('搜索关键词：', whx_word);
}

async function whx_renderResults(whx_keyword) {
  const whx_results = document.getElementById('whx_results');
  whx_results.innerHTML = '<p class="whx_resultEmpty">正在搜索…</p>';

  try {
    const whx_data = await whx_fetchSearch(whx_keyword);
    const whx_matches = whx_data.whx_list;

    if (!whx_matches.length) {
      whx_results.innerHTML = '<p class="whx_resultEmpty">没有找到「' + whx_keyword + '」相关的内容<br><span style="font-size:12px;color:#bbb;">换个关键词试试，比如「包」「礼物」</span></p>';
      return;
    }

    whx_results.innerHTML = '<p class="whx_results__summary">为你找到 ' + whx_data.whx_total + ' 个相关结果</p>' +
      whx_matches.map(function (whx_item) {
        return '<a class="whx_resultItem" href="detail.html?id=' + whx_item.whx_id + '">' +
          '<img class="whx_img" src="' + whx_item.whx_image + '" alt="' + whx_item.whx_title + '">' +
          '<div class="whx_resultItem__info">' +
            '<p class="whx_resultItem__name">' + whx_item.whx_title + '</p>' +
            '<span class="whx_resultItem__tag">' + whx_item.whx_tag + '</span>' +
            (whx_item.whx_price ? '<p class="whx_resultItem__price"><i>¥</i>' + whx_item.whx_price + '</p>' : '') +
          '</div>' +
        '</a>';
      }).join('');

    whx_initImages();
  } catch (whx_error) {
    console.error('搜索失败：', whx_error);
    whx_results.innerHTML = '<p class="whx_resultEmpty">搜索失败，请稍后重试</p>';
  }
}

function whx_showDiscovery() {
  document.getElementById('whx_results').hidden = true;
  document.getElementById('whx_discovery').hidden = false;
}

function whx_bindSearchEvents() {
  const whx_input = document.getElementById('whx_searchInput');
  const whx_panel = document.getElementById('whx_suggestPanel');

  whx_input.addEventListener('input', function () {
    whx_showDiscovery();
    clearTimeout(whx_inputTimer);
    whx_inputTimer = setTimeout(whx_renderSuggestPanel, 220);
  });

  whx_input.addEventListener('focus', function () {
    document.querySelector('.whx_searchBox').classList.add('whx_searchBox--focus');
    whx_renderSuggestPanel();
  });

  whx_input.addEventListener('blur', function () {
    document.querySelector('.whx_searchBox').classList.remove('whx_searchBox--focus');
  });

  whx_input.addEventListener('keydown', function (whx_event) {
    if (whx_event.key === 'Enter') {
      whx_doSearch(whx_input.value);
    }
  });

  document.getElementById('whx_searchSubmit').addEventListener('click', function () {
    whx_doSearch(whx_input.value);
  });

  document.getElementById('whx_backBtn').addEventListener('click', function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'home.html';
    }
  });

  document.getElementById('whx_scanBtn').addEventListener('click', function () {
    whx_toast('识图搜索功能即将上线');
  });

  document.getElementById('whx_voiceBtn').addEventListener('click', function () {
    whx_toast('语音搜索功能即将上线');
  });

  document.getElementById('whx_clearHistory').addEventListener('click', function () {
    whx_history = [];
    whx_storageSet('whx_searchHistory', whx_history);
    whx_renderHistory();
    whx_toast('已清空搜索历史');
  });

  document.getElementById('whx_refreshSuggest').addEventListener('click', function (whx_event) {
    const whx_btn = whx_event.currentTarget;
    whx_btn.classList.add('whx_refreshBtn--spin');
    const whx_grid = document.getElementById('whx_suggestGrid');
    whx_grid.classList.add('whx_suggestGrid--fade');

    setTimeout(function () {
      whx_suggestionWords = whx_suggestionWords.slice().sort(function () {
        return Math.random() - 0.5;
      });
      whx_renderSuggestions();
      whx_grid.classList.remove('whx_suggestGrid--fade');
      whx_btn.classList.remove('whx_refreshBtn--spin');
    }, 240);
  });

  document.getElementById('whx_discovery').addEventListener('click', function (whx_event) {
    const whx_expand = whx_event.target.closest('[data-whx-expand]');
    if (whx_expand) {
      whx_historyOpen = !whx_historyOpen;
      whx_renderHistory();
      return;
    }

    const whx_chip = whx_event.target.closest('[data-whx-word]');
    if (whx_chip) {
      whx_doSearch(whx_chip.getAttribute('data-whx-word'));
      return;
    }

    const whx_hot = whx_event.target.closest('[data-whx-hot]');
    if (whx_hot) {
      const whx_hotWord = whx_hot.getAttribute('data-whx-hot').replace(/^#/, '');
      whx_doSearch(whx_hotWord);
    }
  });

  document.addEventListener('click', function (whx_event) {
    if (!whx_event.target.closest('.whx_searchHeader') && !whx_event.target.closest('.whx_suggestPanel')) {
      whx_panel.classList.remove('whx_suggestPanel--show');
    }
  });
}

document.addEventListener('DOMContentLoaded', async function () {
  whx_renderHistory();
  whx_bindSearchEvents();

  try {
    const whx_data = await whx_apiGet('/rankings');
    whx_suggestionWords = whx_data.whx_suggestions || [];
    whx_renderSuggestions();
    whx_renderHotLists(whx_data);
  } catch (whx_error) {
    console.error('获取榜单数据失败：', whx_error);
  }
});
