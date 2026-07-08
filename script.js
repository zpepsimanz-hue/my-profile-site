// 모바일 메뉴: 토글 버튼 클릭 시 열고 닫기
document.querySelector('.menu-toggle').addEventListener('click', function () {
  document.getElementById('navMenu').classList.toggle('open');
});

// 모바일 메뉴: 링크 클릭 시 닫기
document.querySelectorAll('#navMenu a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.getElementById('navMenu').classList.remove('open');
  });
});
