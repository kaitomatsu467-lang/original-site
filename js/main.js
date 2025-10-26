
$(function () {
  /*=================================================
  スムーススクロール
  ===================================================*/
  // ページ内のリンクをクリックした時に動作する
  $('a[href^="#"]').click(function () {
    // クリックしたaタグのリンクを取得
    let href = $(this).attr("href");
    // ジャンプ先のid名をセット hrefの中身が#もしくは空欄なら,htmlタグをセット
    let target = $(href == "#" || href == "" ? "html" : href);
    // ページトップからジャンプ先の要素までの距離を取得
    let position = target.offset().top;
    // animateでスムーススクロールを行う   ページトップからpositionだけスクロールする
    // 600はスクロール速度で単位はミリ秒  swingはイージングのひとつ
    $("html, body").animate({ scrollTop: position },600 , "swing");
    // urlが変化しないようにfalseを返す
    return false;
  });
});

/* =================================================
  メインビジュアルタイトルのフェードイン
=================================================== */
$(window).on('load', function() {
    // ページロードから0.5秒後に実行
    setTimeout(function() {
        // h1要素にis-showクラスを追加して、CSSアニメーションを発火させる
        $('.mainvisual h1').addClass('is-show');
    }, 500); // 500ミリ秒 = 0.5秒
});

/* =================================================
  パララックススクロール効果
=================================================== */
$(window).scroll(function() {
    // スクロール量を取得
    let scroll = $(window).scrollTop();
    // スクロール量に応じて背景画像をY軸方向に少しだけ移動させる
    // 0.3は移動の速さの調整（値を小さくするとゆっくり動く）
    $('.mainvisual img').css({
        'transform': 'translateY(' + scroll * 0.1 + 'px)'
    });
});

/* =================================================
  スクロール時の要素フェードイン
=================================================== */
function scroll_fadein() {
  // アニメーション対象の要素を全て取得
  $('.fadein').each(function () {
    // 要素の位置（ページトップからの距離）
    let targetPosition = $(this).offset().top;
    // スクロール量
    let scroll = $(window).scrollTop();
    // ウィンドウの高さ
    let windowHeight = $(window).height();

    // 要素が画面の約5%の位置に来たらアニメーションを実行
    // - windowHeight * 0.05 は、画面上部から5%の位置を指します。
    if (scroll > targetPosition - windowHeight * 0.45) {
      $(this).addClass('is-show-fade');
    }
  });
}

// ページ読み込み時とスクロール時に実行
$(window).on('scroll', function() {
  scroll_fadein();
});

// ページロード時にも、既に画面内にある要素をチェックして表示
$(window).on('load', function() {
  scroll_fadein();
});

// responsiveでハンバーガーメニュー実装
$(function(){
  $(".hamburger, .mask").click(function(){
    $("header").toggleClass("open");
  });
});