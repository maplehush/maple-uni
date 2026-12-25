module.exports = {
  extends: [
    "stylelint-config-standard-scss",
    "stylelint-config-recommended-vue/scss",
  ],
  rules: {
    "unit-no-unknown": [true, { ignoreUnits: ["rpx"] }],
    "selector-type-no-unknown": [
      true,
      {
        ignoreTypes: [
          "page",
          "view",
          "text",
          "image",
          "scroll-view",
          "swiper",
          "swiper-item",
          "button",
        ],
      },
    ],
    "selector-pseudo-class-no-unknown": [
      true,
      { ignorePseudoClasses: ["host", "deep"] },
    ],
    "selector-class-pattern": null,
    "custom-property-pattern": null,
    "no-empty-source": null,
    "declaration-property-value-disallowed-list": {
      "/.*/": ["/\\brgba\\(\\s*var\\(/"],
    },
  },
};
