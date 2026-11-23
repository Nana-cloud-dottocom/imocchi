// ハンバーガー
$(function () {
  // ハンバーガーメニューをクリックした時
  $(".hamburger").on("click", function () {
    $("header").toggleClass("open");
  });
  // ヘッダーに対してopenクラスを付与
  // openクラスがついているときはopenクラスを削除
  // toogleClassメソッドはその両方を行う
  $("a").on("click", function () {
    $("header").removeClass("open");
  });
});

// ハンバーガーメニューリンク

// コンセプト
// フィーチャ1と3
$(window).scroll(function () {
  $(".feature1-3").each(function () {
    var scroll = $(window).scrollTop();

    var target = $(this).offset().top;

    var windowHeight = $(window).height();

    if (scroll > target - windowHeight + 200) {
      // outerHeight()はpaddingを含めた高さを取得する
      $(this).addClass("feature1-3-in");
    }
  });
});

// フィーチャ2
$(window).scroll(function () {
  $(".feature2").each(function () {
    var scroll = $(window).scrollTop();

    var target = $(this).offset().top;

    var windowHeight = $(window).height();

    if (scroll > target - windowHeight + 200) {
      // outerHeight()はpaddingを含めた高さを取得する
      $(this).addClass("feature2-in");
    }
  });
});

// いもっちのおすすめ
$(window).scroll(function () {
  $(".recommend").each(function () {
    var scroll = $(window).scrollTop();

    var target = $(this).offset().top;

    var windowHeight = $(window).height();

    if (scroll > target - windowHeight + 200) {
      // outerHeight()はpaddingを含めた高さを取得する
      $(this).addClass("recommend-in");
    }
  });
});

// メニュー
$(window).scroll(function () {
  $(".menu-card").each(function () {
    var scroll = $(window).scrollTop();

    var target = $(this).offset().top;

    var windowHeight = $(window).height();

    if (scroll > target - windowHeight + 200) {
      // outerHeight()はpaddingを含めた高さを取得する
      $(this).addClass("menu-card-in");
    }
  });
});

// オンラインショップ
$(window).scroll(function () {
  $(".product").each(function () {
    var scroll = $(window).scrollTop();

    var target = $(this).offset().top;

    var windowHeight = $(window).height();

    if (scroll > target - windowHeight + 200) {
      // outerHeight()はpaddingを含めた高さを取得する
      $(this).addClass("product-in");
    }
  });
});

// アクセス
$(window).scroll(function () {
  $(".access").each(function () {
    var scroll = $(window).scrollTop();

    var target = $(this).offset().top;

    var windowHeight = $(window).height();

    if (scroll > target - windowHeight + 200) {
      // outerHeight()はpaddingを含めた高さを取得する
      $(this).addClass("access-in");
    }
  });
});

$(function () {
  var $menuGrid = $(".menu-grid");
  var mq = window.matchMedia("(max-width: 639px)"); // 639px以下かどうかを見張る

  // スライダーを始める
  function initSlider() {
    if ($menuGrid.hasClass("slick-initialized")) return; // 二重に始めない

    // ふわっと表示のクラスをつけておく（グリッドに戻ったときに透明のままになるのを防ぐ）
    $menuGrid.find(".menu-card").addClass("menu-card-in");

    $menuGrid.slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      infinite: true,
      dots: true,
      arrows: true,
      accessibility: true,
      prevArrow:
        '<button type="button" class="menu-slider__arrow menu-slider__arrow--prev" aria-label="前のメニューを見る">' +
        '<span class="material-symbols-outlined" aria-hidden="true">chevron_left</span></button>',
      nextArrow:
        '<button type="button" class="menu-slider__arrow menu-slider__arrow--next" aria-label="次のメニューを見る">' +
        '<span class="material-symbols-outlined" aria-hidden="true">chevron_right</span></button>',
    });
  }

  // スライダーをやめる（元のグリッドに戻す）
  function destroySlider() {
    if (!$menuGrid.hasClass("slick-initialized")) return; // 始まっていなければ何もしない
    $menuGrid.slick("unslick");
  }

  // 今の幅に合わせて切り替える
  function update() {
    if (mq.matches) {
      initSlider();
    } else {
      destroySlider();
    }
  }

  update(); // ページを開いたときに1回

  // 幅が639pxをまたいだときに、もう一度切り替える
  if (mq.addEventListener) {
    mq.addEventListener("change", update);
  } else {
    mq.addListener(update); // 古いSafari用
  }
});
