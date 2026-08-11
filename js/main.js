// 헤더 - 스크롤 시 반투명 블러 효과 토글
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const toggleHeaderScrolled = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };

  toggleHeaderScrolled();
  window.addEventListener('scroll', toggleHeaderScrolled, { passive: true });
});

// 인덱스 페이지 - 사이드 메뉴 클릭 시 오른쪽 콘텐츠 패널 전환 및 하위메뉴 아코디언 토글
document.addEventListener('DOMContentLoaded', () => {
  const menuItems = document.querySelectorAll('.side-menu-item');
  if (menuItems.length === 0) return;

  menuItems.forEach((item) => {
    item.addEventListener('click', () => {
      const submenuList = item.nextElementSibling;
      const hasSubmenu = submenuList && submenuList.classList.contains('side-submenu-list');

      if (hasSubmenu) {
        toggleGroup(item, submenuList);
      } else {
        switchPane(item);
      }
    });
  });

  // 상위메뉴의 하위메뉴를 독립적으로 열고 닫는다 (다른 메뉴 상태에 영향 없음)
  function toggleGroup(parentItem, submenuList) {
    const isOpen = submenuList.classList.toggle('is-open');
    parentItem.classList.toggle('is-open', isOpen);

    if (isOpen) {
      const firstChild = submenuList.querySelector('.side-menu-item');
      if (firstChild) switchPane(firstChild);
    }
  }

  function switchPane(clicked) {
    const target = clicked.dataset.target;
    const parentSubmenuList = clicked.closest('.side-submenu-list');
    const parentItem = parentSubmenuList
      ? parentSubmenuList.parentElement.querySelector(':scope > .side-menu-item')
      : null;

    document.querySelectorAll('.side-menu-item').forEach((item) => {
      item.classList.toggle('is-active', item === clicked || item === parentItem);
    });

    document.querySelectorAll('.content-pane').forEach((pane) => {
      pane.classList.toggle('is-active', pane.id === `pane-${target}`);
    });

    // 선택된 하위메뉴가 속한 상위 그룹에 맞춰 상단 GNB 활성 표시도 갱신
    const gnbTarget = (parentItem || clicked).dataset.target;
    document.querySelectorAll('.gnb-menu a[data-target]').forEach((link) => {
      link.classList.toggle('is-active', link.dataset.target === gnbTarget);
    });
  }
});

// 가이드 표 - 마우스오버한 셀과 같은 열의 셀들도 함께 하이라이트 (행 강조는 CSS만으로 처리)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.guide-table').forEach((table) => {
    const dataCells = table.querySelectorAll('tbody td');

    dataCells.forEach((cell) => {
      cell.addEventListener('mouseenter', () => toggleColumnHighlight(table, cell.cellIndex, true));
      cell.addEventListener('mouseleave', () => toggleColumnHighlight(table, cell.cellIndex, false));
    });
  });

  function toggleColumnHighlight(table, colIndex, isOn) {
    table.querySelectorAll('tbody tr').forEach((row) => {
      const cell = row.children[colIndex];
      if (cell) cell.classList.toggle('guide-table-col-hover', isOn);
    });
  }
});
