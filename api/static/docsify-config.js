window.$docsify = {
    name: 'AutoJs6',
    repo: 'SuperMonster003/AutoJs6-Documentation',
    notFoundPage: '404.md',
    loadSidebar: 'sidebar.md',
    subMaxLevel: 3,
    coverpage: true,
    loadNavbar: false,
    auto2top: true,
    homepage: 'overview.md',
    search: {
        maxAge: 86400000, // Expiration time, the default one day
        // The index is cached in localStorage, which is shared by every site on the same origin.
        namespace: 'autojs6',
        paths: 'auto',
        placeholder: '搜索文档',
        noData: '无搜索结果',
    },
    copyCode: {
        buttonText: 'Copy',
        errorText: 'Error',
        successText: 'Copied',
    },
};

// 二级目录分组折叠：侧边栏中纯文本分组节点（新增功能/识别类/控制类/云控类/打包类）可点击展开/收起
window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook) {
    hook.doneEach(function () {
        if (!document.getElementById('sidebar-group-style')) {
            var style = document.createElement('style');
            style.id = 'sidebar-group-style';
            style.textContent = '.sidebar-nav li.sidebar-group{cursor:pointer;list-style:none}'
                + '.sidebar-nav li.sidebar-group>.sidebar-group-label{font-weight:600}'
                + '.sidebar-nav li.sidebar-group>.sidebar-group-label::before{content:"▾ ";font-size:11px}'
                + '.sidebar-nav li.sidebar-group.collapsed>.sidebar-group-label::before{content:"▸ "}'
                + '.sidebar-nav li.sidebar-group.collapsed>ul{display:none}';
            document.head.appendChild(style);
        }
        document.querySelectorAll('.sidebar-nav li').forEach(function (li) {
            var sub = li.querySelector(':scope > ul');
            if (!sub || li.querySelector(':scope > a')) return; // 只处理纯文本分组，不动页面链接的标题子目录
            if (li.dataset.groupReady) return;
            li.dataset.groupReady = '1';
            li.classList.add('sidebar-group');
            var label = document.createElement('span');
            label.className = 'sidebar-group-label';
            while (li.firstChild && li.firstChild !== sub) label.appendChild(li.firstChild);
            li.insertBefore(label, sub);
            label.addEventListener('click', function () { li.classList.toggle('collapsed'); });
        });
    });
});
