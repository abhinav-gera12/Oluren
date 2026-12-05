import fs from "fs"

const dest = new URL("../app/carevia.css", import.meta.url)

const css = String.raw`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&display=swap');

/*
  CareVia layout — Tailwind v4 conversion.
  Semantic class names preserved for page.tsx.
  @apply + theme tokens; raw CSS for Ant Design / pseudo-elements.
*/

:root {
  --teal: #167568;
  --teal-dark: #125c53;
  --ink: #25332f;
  --muted: #74817b;
  --line: #e9eeeb;
  --canvas: #f7f8f6;
  --mint: #e7f4ef;
  --gold: #d7a552;
}

@layer base {
  body {
    @apply m-0 bg-canvas font-sans text-ink antialiased;
  }

  button {
    @apply font-sans;
  }
}

@layer components {
  .app-shell {
    @apply min-h-screen;
  }

  .topbar {
    @apply sticky top-0 z-20 flex h-[74px] items-center gap-7 border-b border-[#edf0ed] bg-white px-5 sm:px-6 tablet:px-[clamp(20px,5vw,82px)];
  }

  .brand {
    @apply flex cursor-pointer items-center gap-2 border-0 bg-transparent text-2xl font-bold tracking-tight text-brand;
  }

  .brand-mark {
    @apply inline-grid size-[31px] place-items-center rounded-[10px] bg-[#e5f3ee] text-base text-teal;
  }

  .top-location {
    @apply ml-6 hidden items-center gap-1.5 whitespace-nowrap border-l border-line pl-6 text-[13px] text-ink-soft md:flex;
  }

  .top-location .anticon {
    @apply text-teal;
  }

  .top-location b {
    @apply font-semibold text-[#394943];
  }

  .location-chevron {
    @apply text-lg text-[#98a29d];
  }

  .top-links {
    @apply mx-auto hidden items-center gap-7 text-[#58655f] md:flex;
  }

  .top-links button {
    @apply cursor-pointer border-0 bg-transparent text-[13px] text-inherit;
  }

  .top-links button:hover {
    @apply text-teal;
  }

  .top-actions {
    @apply ml-auto flex items-center gap-3.5;
  }

  .role-switch {
    @apply !border !border-[#e6ece8] !text-xs !text-[#45544d];
  }

  .user-avatar {
    @apply !bg-[#e8e6dc] !font-bold !text-[#57634f];
  }

  .mobile-menu {
    @apply block border-0 bg-transparent text-[19px] text-[#47564e] md:hidden;
  }

  .workspace {
    @apply mx-auto flex min-h-[calc(100vh-74px)] max-w-[1600px];
  }

  .side-rail {
    @apply hidden w-[230px] shrink-0 flex-col border-r border-[#edf0ed] bg-white px-[18px] pb-5 pt-[29px] lg:flex;
  }

  .rail-label {
    @apply px-[13px] pb-3 text-[10px] font-bold tracking-[1.5px] text-[#98a39e];
  }

  .side-rail .ant-menu {
    @apply !border-e-0 text-[13px] text-[#637069];
  }

  .side-rail .ant-menu-item {
    @apply my-0.5 h-[43px] w-full leading-[43px];
  }

  .side-rail .ant-menu-item-selected {
    @apply !bg-[#eaf5f1] !font-semibold !text-teal;
  }

  .side-rail .ant-menu-item .anticon {
    @apply text-base;
  }

  .rail-bottom {
    @apply mt-auto;
  }

  .help-card {
    @apply mx-0.5 my-5 rounded-[13px] bg-[#f6f8f6] px-[15px] py-[17px];
  }

  .help-icon {
    @apply mb-3 grid size-[30px] place-items-center rounded-[9px] bg-[#e2f0eb] text-teal;
  }

  .help-card > b {
    @apply text-[13px];
  }

  .help-card p {
    @apply my-1.5 text-[11px] leading-relaxed text-[#77847d];
  }

  .help-card .ant-btn {
    @apply p-0 text-[11px];
  }

  .demo-note {
    @apply flex items-center gap-1.5 border-t border-[#edf0ed] px-1.5 pt-[17px] text-[10px] text-[#89948e];
  }

  .demo-dot,
  .green-dot {
    @apply inline-block size-[7px] rounded-full bg-[#54a889];
  }

  .demo-note button {
    @apply ml-auto cursor-pointer border-0 bg-transparent text-[10px] text-[#7b8982] underline;
  }

  .main-content {
    @apply min-w-0 flex-1;
  }

  .hero {
    @apply grid items-center gap-5 overflow-hidden bg-[#f8faf8] px-[18px] py-9 sm:px-7 sm:py-11 tablet:grid-cols-[1.15fr_.85fr] tablet:gap-11 tablet:px-[clamp(30px,6vw,93px)] tablet:py-[66px];
  }

  .hero-copy {
    @apply max-w-none tablet:max-w-[720px];
  }

  .eyebrow {
    @apply flex items-center gap-2 text-[10px] font-bold tracking-[1.8px] text-teal;
  }

  .eyebrow-line {
    @apply h-px w-[22px] bg-[#75a99e];
  }

  .hero h1,
  .dashboard-top h1,
  .search-page h1 {
    @apply my-[18px] max-w-[660px] font-display text-[38px] font-semibold leading-[1.12] tracking-tight text-[#263b34] sm:text-[43px] tablet:text-[clamp(40px,4vw,57px)];
  }

  .hero h1 em,
  .how-intro h2 em {
    @apply font-semibold text-teal;
  }

  .hero-copy > p {
    @apply my-[18px] mb-6 max-w-[520px] text-[13px] leading-[1.7] text-[#728078] sm:text-[15px];
  }

  .search-panel {
    @apply flex max-w-[785px] flex-wrap items-center gap-1 rounded-[13px] border border-[#e8eeea] bg-white p-2 shadow-[0_9px_30px_#1c41320b] sm:p-2.5 tablet:flex-nowrap;
  }

  .search-panel label {
    @apply flex min-w-full flex-1 flex-col gap-1 border-b border-[#f0f2f0] px-2 py-1.5 sm:min-w-[40%] sm:border-b-0 sm:border-r-0 sm:px-3 tablet:min-w-0 tablet:border-r tablet:border-[#eef1ef];
  }

  .search-panel label > span {
    @apply text-[10px] font-semibold text-[#718078];
  }

  .search-panel .ant-select-selector,
  .search-panel .ant-picker {
    @apply !border-0 !p-0 !text-xs !text-[#384a41] !shadow-none;
  }

  .search-panel .ant-select,
  .search-panel .ant-picker {
    @apply w-full;
  }

  .search-panel > .ant-btn {
    @apply mt-1 h-[49px] flex-1 whitespace-nowrap px-[17px] sm:mt-0;
  }

  .hero-proof {
    @apply mt-[19px] flex flex-wrap items-center gap-2.5 text-[10px] text-[#7a8780] sm:text-[11px];
  }

  .hero-proof b {
    @apply text-[#425249];
  }

  .proof-avatars {
    @apply flex pl-1;
  }

  .proof-avatars .ant-avatar {
    @apply -ml-[5px] border-2 border-white;
  }

  .proof-stars {
    @apply border-l border-[#dce3de] pl-3 text-[#66746d];
  }

  .proof-stars .anticon {
    @apply text-[#dfa63c];
  }

  .hero-art {
    @apply hidden min-h-[370px] place-items-center tablet:grid;
  }

  .hero-circle {
    @apply relative grid size-[min(390px,33vw)] min-h-[300px] min-w-[300px] place-items-center rounded-full bg-[#e4f0ea] laptop:size-[310px] laptop:min-h-[280px] laptop:min-w-[280px];
  }

  .hero-circle:before,
  .hero-circle:after {
    content: '';
    @apply absolute rounded-full border border-[#d0e4da];
  }

  .hero-circle:before {
    inset: 20px;
  }

  .hero-circle:after {
    inset: 45px;
  }

  .halo {
    @apply absolute rounded-full border border-dashed border-[#c1d9ce];
  }

  .halo-one {
    inset: -12px;
  }

  .halo-two {
    inset: 65px;
  }

  .hero-heart {
    @apply grid size-[137px] -rotate-[8deg] place-items-center rounded-[42%_58%_54%_46%] bg-white text-[58px] text-[#58a28a] shadow-[0_16px_50px_#325e471c];
  }

  .care-bubble {
    @apply absolute z-[2] flex items-center gap-2.5 whitespace-nowrap rounded-[11px] border border-[#edf1ed] bg-white px-[15px] py-3 shadow-[0_10px_30px_#203c3010];
  }

  .care-bubble .anticon {
    @apply text-[17px] text-[#3b9b7e];
  }

  .care-bubble span {
    @apply flex flex-col gap-1;
  }

  .care-bubble b {
    @apply text-[11px] text-[#34463e];
  }

  .care-bubble small {
    @apply text-[9px] text-[#849089];
  }

  .bubble-one {
    @apply right-0 top-[38px] laptop:-right-[15px];
  }

  .bubble-two {
    @apply bottom-[90px] -left-12 laptop:-left-[25px];
  }

  .bubble-icon {
    @apply !grid size-[29px] place-items-center rounded-[9px] bg-[#f7ece0];
  }

  .bubble-icon .anticon {
    @apply text-[#b47b38];
  }

  .hero-quote {
    @apply absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-center font-display text-xs italic text-[#426456];
  }

  .hero-quote small {
    @apply mt-1 block font-sans text-[9px] not-italic text-[#87938c];
  }

  .trust-strip {
    @apply grid grid-cols-2 gap-3.5 border-y border-[#edf1ed] bg-white px-[18px] py-4 sm:gap-4 sm:px-7 tablet:grid-cols-4 tablet:gap-5 tablet:px-[clamp(30px,6vw,93px)];
  }

  .trust-strip > div {
    @apply flex items-center gap-2 sm:gap-3;
  }

  .trust-strip .anticon {
    @apply grid size-[30px] place-items-center rounded-[10px] bg-[#edf5f1] text-sm text-[#4c927c] sm:size-9 sm:text-base;
  }

  .trust-strip span {
    @apply flex flex-col gap-1;
  }

  .trust-strip b {
    @apply text-[9px] text-[#43524b] sm:text-[11px];
  }

  .trust-strip small {
    @apply text-[8px] text-[#87918c] sm:text-[10px];
  }

  .section-block {
    @apply px-[18px] py-9 sm:px-7 sm:py-[42px] tablet:px-[clamp(30px,6vw,93px)] tablet:py-14;
  }

  .section-heading {
    @apply mb-6 flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-end;
  }

  .section-heading h2,
  .how-intro h2 {
    @apply my-1 font-display text-[25px] tracking-tight text-[#2b3d35] sm:text-[31px];
  }

  .section-heading p,
  .how-intro > p {
    @apply m-0 text-xs text-[#7b8881];
  }

  .section-heading > .ant-btn {
    @apply whitespace-nowrap p-0 pb-0 text-[10px] sm:pb-1.5 sm:text-xs;
  }

  .category-grid {
    @apply grid grid-cols-1 gap-3.5 sm:grid-cols-2 tablet:grid-cols-3;
  }

  .category-card {
    @apply relative flex min-h-[145px] cursor-pointer flex-col items-start rounded-[13px] border border-[#ebefec] bg-white p-3.5 text-left transition-all duration-200 sm:min-h-[155px] sm:p-[19px];
  }

  .category-card:hover {
    @apply -translate-y-0.5 border-[#b7d5c9] shadow-[0_9px_22px_#2446370a];
  }

  .category-icon {
    @apply mb-3.5 grid size-[38px] place-items-center rounded-[11px] text-[17px];
  }

  .mint {
    @apply bg-[#e6f3ee] text-[#468a75];
  }

  .peach {
    @apply bg-[#fbefe5] text-[#b47a51];
  }

  .lilac {
    @apply bg-[#eeedf8] text-[#7771a4];
  }

  .blue {
    @apply bg-[#e9f1f5] text-[#5d8598];
  }

  .sand {
    @apply bg-[#f6f0e5] text-[#a88c52];
  }

  .rose {
    @apply bg-[#f8e9e8] text-[#af746e];
  }

  .category-title {
    @apply text-xs font-bold text-[#35453d] sm:text-[13px];
  }

  .category-desc {
    @apply mt-1 text-[9px] text-[#87928c] sm:text-[10px];
  }

  .category-price {
    @apply mt-3 text-[10px] font-semibold text-[#43816f];
  }

  .category-arrow {
    @apply absolute right-[17px] top-5 text-xs text-[#9bb1a7];
  }

  .how-section {
    @apply mx-[18px] grid grid-cols-1 items-center gap-6 rounded-[18px] bg-[#eaf3ee] px-5 py-6 sm:mx-7 sm:gap-6 sm:px-[30px] tablet:mx-[clamp(30px,6vw,93px)] tablet:grid-cols-[.8fr_1.2fr] tablet:gap-[55px] tablet:px-[46px] tablet:py-11;
  }

  .how-intro h2 {
    @apply my-3 text-[26px] leading-snug sm:text-[30px];
  }

  .how-intro > p {
    @apply mb-[18px] max-w-[300px] leading-relaxed;
  }

  .how-intro .ant-btn {
    @apply h-[42px];
  }

  .steps-list {
    @apply flex flex-col;
  }

  .how-step {
    @apply flex items-start gap-[17px] border-b border-[#d8e6de] py-3;
  }

  .how-step:last-child {
    @apply border-0;
  }

  .step-no {
    @apply font-display text-lg text-[#71a28f];
  }

  .how-step b {
    @apply text-xs text-[#3a4c43];
  }

  .how-step p {
    @apply m-0 mt-1 text-[10px] text-[#7b8981];
  }

  .step-check {
    @apply ml-auto pt-0.5 text-[#75a993];
  }

  .featured-section {
    @apply pt-[57px];
  }

  .featured-section .section-heading {
    @apply flex-col items-start sm:flex-row;
  }

  .professional-grid {
    @apply grid grid-cols-1 gap-3.5 sm:grid-cols-2 tablet:grid-cols-3 tablet:gap-3.5 laptop:gap-2.5;
  }

  .results-grid {
    @apply grid grid-cols-1 gap-3.5 sm:grid-cols-2 tablet:grid-cols-3;
  }

  .pro-card {
    @apply border border-[#ebefec] shadow-[0_3px_12px_#20372b05];
  }

  .pro-card .ant-card-body {
    @apply p-[19px] laptop:p-3.5;
  }

  .pro-top {
    @apply flex items-center gap-[11px];
  }

  .pro-ident {
    @apply min-w-0 flex-1;
  }

  .pro-name {
    @apply text-[13px] font-bold text-[#34453d];
  }

  .verified-icon {
    @apply ml-0.5 text-[13px] text-[#4e9c80];
  }

  .pro-role {
    @apply mt-1 text-[10px] text-[#829087];
  }

  .pro-rating {
    @apply mt-3.5 flex items-center gap-1 text-[10px] text-[#58675f];
  }

  .pro-rating > span {
    @apply text-[#8a958f];
  }

  .star-icon {
    @apply text-[11px] text-[#dfa63c];
  }

  .dot-sep {
    @apply px-0.5;
  }

  .skill-row {
    @apply mt-3.5 flex flex-wrap gap-1;
  }

  .skill-row .ant-tag {
    @apply m-0 rounded-[5px] border-0 bg-[#f3f6f3] px-1.5 py-0.5 text-[9px] text-[#69776f];
  }

  .pro-bottom {
    @apply mt-[15px] flex items-end justify-between border-t border-[#eff2ef] pt-3.5;
  }

  .price {
    @apply text-[17px] font-bold text-[#30443a];
  }

  .price small {
    @apply text-[10px] font-normal text-[#87928c];
  }

  .available {
    @apply mt-1 text-[9px] text-[#6e8177];
  }

  .green-dot {
    @apply mr-1 size-1.5;
  }

  .pro-actions {
    @apply flex gap-1.5;
  }

  .pro-actions .ant-btn {
    @apply h-[31px] px-[11px] text-[10px];
  }

  .footer {
    @apply flex flex-col items-start justify-between gap-3.5 border-t border-[#e9eeeb] px-[18px] py-[22px] text-[10px] text-[#86918a] sm:flex-row sm:flex-wrap sm:items-center sm:px-7 tablet:px-[clamp(30px,6vw,93px)] tablet:py-[26px];
  }

  .footer > span {
    @apply text-[9px] sm:text-[10px];
  }

  .footer-brand {
    @apply grid grid-cols-[30px_auto] items-center gap-x-1.5 text-[17px] font-bold text-[#31584e];
  }

  .footer-brand .brand-mark {
    @apply row-span-2;
  }

  .footer-brand small {
    @apply col-start-2 text-[9px] font-normal text-[#87928b];
  }

  .dashboard-page,
  .search-page,
  .detail-page {
    @apply mx-auto max-w-[1400px] px-[15px] py-[27px] sm:px-[22px] sm:py-[30px] tablet:px-[clamp(26px,4.5vw,68px)] tablet:pb-[60px] tablet:pt-[39px] laptop:px-[30px];
  }

  .dashboard-top {
    @apply mb-6 flex flex-col items-start justify-between gap-[18px] tablet:flex-row tablet:items-end;
  }

  .dashboard-top h1,
  .search-page h1 {
    @apply my-1.5 text-[30px] sm:text-[35px];
  }

  .dashboard-top h1 span {
    @apply font-sans text-2xl text-[#dbad5c];
  }

  .dashboard-top p,
  .search-page > p {
    @apply m-0 text-xs text-[#849088];
  }

  .dashboard-actions {
    @apply flex w-full gap-2 tablet:w-auto;
  }

  .dashboard-actions .ant-btn {
    @apply flex-1 px-[7px] text-[10px] tablet:flex-none tablet:text-[11px];
  }

  .stats-grid {
    @apply mb-[17px] grid grid-cols-2 gap-2 sm:gap-3.5 tablet:grid-cols-4;
  }

  .stat-card {
    @apply border border-[#ebefec] shadow-[0_2px_10px_#20372b04];
  }

  .stat-card .ant-card-body {
    @apply px-[13px] py-3 sm:px-[18px] sm:py-4;
  }

  .stat-top {
    @apply flex items-center justify-between text-[10px] text-[#7b8880];
  }

  .stat-icon {
    @apply grid size-[30px] place-items-center rounded-[9px] bg-[#edf5f1] text-sm text-[#55937f];
  }

  .stat-card strong {
    @apply my-1.5 block text-[22px] tracking-tight text-[#2c3d35] sm:text-[25px];
  }

  .stat-card small {
    @apply text-[8px] text-[#85918a] sm:text-[9px];
  }

  .dashboard-columns {
    @apply grid grid-cols-1 gap-4 tablet:grid-cols-[1.55fr_1fr];
  }

  .primary-column,
  .secondary-column {
    @apply flex min-w-0 flex-col gap-[15px];
  }

  .content-card {
    @apply border border-[#ebefec] shadow-[0_2px_10px_#20372b04];
  }

  .content-card .ant-card-body {
    @apply p-[15px] sm:p-[19px];
  }

  .card-heading {
    @apply mb-[17px] flex items-start justify-between;
  }

  .card-heading h3 {
    @apply mb-1 text-[13px] text-[#34453d];
  }

  .card-heading > div > span {
    @apply text-[10px] text-[#89948e];
  }

  .card-heading .ant-btn-link,
  .card-heading .ant-btn-text {
    @apply h-auto px-1 py-0 text-[10px];
  }

  .card-heading .ant-btn-primary {
    @apply h-9 shrink-0 whitespace-nowrap px-4 text-[13px] font-semibold leading-[34px] !text-white;
  }

  .card-heading .ant-btn-primary span {
    @apply !text-[13px] !text-white;
  }

  .heading-icon {
    @apply text-[17px] text-[#5b9b84];
  }

  .upcoming-visit {
    @apply flex flex-wrap items-center gap-3.5 rounded-xl border border-[#eef2ee] bg-[#f8faf8] p-3.5;
  }

  .upcoming-visit > .ant-tag {
    @apply ml-[60px] sm:ml-0;
  }

  .visit-date {
    @apply flex size-12 h-[52px] w-12 shrink-0 flex-col items-center justify-center rounded-[10px] border border-[#e4ece6] bg-white;
  }

  .visit-date b {
    @apply text-lg leading-none text-[#34564a];
  }

  .visit-date span {
    @apply mt-1 text-[8px] tracking-wide text-[#91a096];
  }

  .visit-info {
    @apply min-w-0 flex-1;
  }

  .visit-title {
    @apply text-[11px] font-bold text-[#35463d];
  }

  .visit-meta {
    @apply mt-1.5 flex flex-wrap items-center gap-1 text-[9px] leading-relaxed text-[#839088];
  }

  .visit-provider {
    @apply mt-2 flex items-center gap-1.5 text-[9px] text-[#6c7a72];
  }

  .visit-footer {
    @apply flex items-center justify-between pt-3;
  }

  .visit-footer > span {
    @apply text-[9px] text-[#718078];
  }

  .visit-footer > span .anticon {
    @apply mr-1 text-[#53a184];
  }

  .visit-footer .ant-btn {
    @apply h-[30px] text-[10px];
  }

  .quick-services {
    @apply grid grid-cols-2 gap-2 tablet:grid-cols-4;
  }

  .quick-services button {
    @apply flex cursor-pointer flex-col items-start rounded-[10px] border border-[#edf1ee] bg-white px-2 py-[11px] text-left;
  }

  .quick-services .category-icon {
    @apply mb-2 size-[30px] text-sm;
  }

  .quick-services b {
    @apply text-[9px] text-[#45534b];
  }

  .quick-services small {
    @apply mt-1 text-[8px] text-[#89958e];
  }

  .circle-people > div,
  .request-row,
  .queue-row {
    @apply flex items-center gap-2 border-b border-[#f0f2f0] py-2;
  }

  .circle-people > div:last-child {
    @apply mb-2 border-0;
  }

  .circle-people > div > span:nth-child(2),
  .request-row > div,
  .queue-row > div {
    @apply flex flex-1 flex-col gap-1;
  }

  .circle-people b,
  .request-row b,
  .queue-row b {
    @apply text-[10px] text-[#425148];
  }

  .circle-people small,
  .request-row small,
  .queue-row small {
    @apply text-[9px] text-[#8a958e];
  }

  .circle-people .ant-tag,
  .queue-row .ant-tag {
    @apply m-0 text-[8px];
  }

  .care-team-card > .ant-card-body > .ant-btn {
    @apply mt-2 h-[34px] text-[10px];
  }

  .profile-progress {
    @apply flex items-center gap-3.5 border-b border-[#eef1ef] px-0 py-2 pb-3.5;
  }

  .profile-progress > div:last-child {
    @apply flex flex-col gap-1.5;
  }

  .profile-progress b {
    @apply text-[11px];
  }

  .profile-progress small {
    @apply text-[9px] leading-relaxed text-[#89948d];
  }

  .checklist {
    @apply flex flex-col gap-2 px-0 py-3.5;
  }

  .checklist span {
    @apply text-[9px] text-[#6e7d74];
  }

  .checklist .anticon {
    @apply mr-1 text-[#58a287];
  }

  .checklist .pending-check {
    @apply text-[#a18451];
  }

  .activity-item {
    @apply flex gap-2.5 border-b border-[#f0f2f0] py-2;
  }

  .activity-item:last-child {
    @apply border-0;
  }

  .activity-symbol {
    @apply grid size-[25px] shrink-0 place-items-center rounded-lg bg-[#eff5f1] text-xs font-bold text-[#528f79];
  }

  .activity-item > div {
    @apply flex min-w-0 flex-col gap-0.5;
  }

  .activity-item b {
    @apply text-[9px] text-[#435249];
  }

  .activity-item small {
    @apply text-[8px] text-[#87928b];
  }

  .activity-item time {
    @apply text-[8px] text-[#a0a9a3];
  }

  .admin-alert {
    @apply flex items-center gap-2.5 border-b border-[#eff2ef] py-3;
  }

  .admin-alert-icon {
    @apply grid size-[31px] place-items-center rounded-[9px] bg-[#eaf4ef] text-[#478d76];
  }

  .admin-alert-icon.orange {
    @apply bg-[#fcf2e2] text-[#bd8e43];
  }

  .admin-alert > div {
    @apply flex flex-1 flex-col gap-1;
  }

  .admin-alert b {
    @apply text-[10px];
  }

  .admin-alert small {
    @apply text-[9px] text-[#86928b];
  }

  .admin-alert > .anticon {
    @apply text-[10px] text-[#9aa59e];
  }

  .care-team-card .admin-alert:last-of-type {
    @apply mb-3;
  }

  .find-controls {
    @apply my-6 flex flex-wrap gap-2;
  }

  .find-controls .ant-input-affix-wrapper {
    @apply max-w-none flex-[1_1_100%] tablet:max-w-[330px];
  }

  .find-controls .ant-select {
    @apply w-[170px] flex-1 tablet:flex-none;
  }

  .find-controls > .ant-btn {
    @apply ml-0 tablet:ml-auto;
  }

  .results-heading {
    @apply mb-[15px] flex flex-col items-start justify-between gap-2.5 text-[11px] text-[#849088] sm:flex-row sm:items-center;
  }

  .results-heading b {
    @apply text-[#43534b];
  }

  .results-heading .ant-segmented {
    @apply max-w-full overflow-auto text-[10px];
  }

  .detail-page > .ant-btn {
    @apply mb-3 pl-0 text-[11px];
  }

  .profile-hero {
    @apply flex flex-wrap items-center gap-[18px] border-b border-[#edf1ee] px-0 pb-6 pt-2;
  }

  .profile-hero > div {
    @apply min-w-[calc(100%-115px)] flex-1;
  }

  .profile-hero h1 {
    @apply m-0 mb-1 font-display text-[23px] sm:text-[29px];
  }

  .profile-hero p {
    @apply m-0 mb-1.5 text-xs text-[#819087];
  }

  .profile-hero .ant-rate {
    @apply text-xs;
  }

  .profile-hero > div > span {
    @apply text-[10px] text-[#87928b];
  }

  .profile-hero > .ant-btn {
    @apply w-full;
  }

  .profile-hero .ant-avatar {
    @apply !size-[65px] !leading-[65px] sm:!size-[88px] sm:!leading-[88px];
  }

  .profile-facts {
    @apply mb-[22px] grid grid-cols-2 gap-y-4 border-b border-[#edf1ee] py-[22px] tablet:grid-cols-4 tablet:gap-y-0;
  }

  .profile-facts div {
    @apply flex flex-col gap-1 border-r border-[#edf0ed] pl-3.5;
  }

  .profile-facts div:first-child {
    @apply pl-0;
  }

  .profile-facts div:nth-child(2) {
    @apply border-0 tablet:border-r;
  }

  .profile-facts div:last-child {
    @apply border-0;
  }

  .profile-facts b {
    @apply text-[11px];
  }

  .profile-facts small {
    @apply text-[9px] text-[#89948d];
  }

  .detail-page h3 {
    @apply text-[15px];
  }

  .profile-copy {
    @apply max-w-[760px] text-xs leading-[1.8] text-[#76847c];
  }

  .booking-modal-content {
    @apply pt-4 sm:pt-[22px];
  }

  .booking-step-heading h3 {
    @apply m-0 mb-1 text-[15px] sm:text-[17px];
  }

  .booking-step-heading p {
    @apply m-0 mb-[18px] text-[11px] text-[#849088];
  }

  .modal-actions {
    @apply mt-[22px] flex justify-between;
  }

  .modal-actions .ant-btn {
    @apply min-w-[100px];
  }

  .price-review > div {
    @apply flex justify-between border-b border-[#eff2ef] py-2.5 text-[11px] text-[#64726a];
  }

  .price-review .price-total {
    @apply border-0 pt-[15px] text-[#263e34];
  }

  .price-total strong {
    @apply text-xl;
  }

  .price-review > small {
    @apply text-[9px] text-[#929c96];
  }

  .booking-success {
    @apply px-[25px] pb-[15px] pt-[35px] text-center;
  }

  .booking-success > .anticon {
    @apply text-[48px] text-[#50a382];
  }

  .booking-success h2 {
    @apply font-display text-[25px] text-[#30483c];
  }

  .booking-success p {
    @apply text-xs leading-[1.7] text-[#7c8981];
  }

  .success-summary {
    @apply my-5 flex flex-col gap-1.5 rounded-[10px] bg-[#f5f8f5] p-3.5 text-[11px];
  }

  .success-summary span {
    @apply text-[10px] text-[#829087];
  }

  .booking-success > small {
    @apply mt-[11px] block text-[9px] text-[#87928b];
  }

  .drawer-role {
    @apply mt-5 flex flex-col gap-2.5 border-t border-[#eee] pt-[18px];
  }

  .drawer-role > span {
    @apply text-[10px] tracking-wide text-[#89948d];
  }

  .sr-only {
    @apply absolute m-[-1px] h-px w-px overflow-hidden whitespace-nowrap border-0 p-0;
    clip: rect(0, 0, 0, 0);
  }

  /* Side rail width tweak near laptop breakpoint */
  @media (min-width: theme(--breakpoint-tablet)) and (max-width: theme(--breakpoint-laptop)) {
    .side-rail {
      @apply w-[195px];
    }

    .hero {
      @apply gap-5 px-[38px];
    }

    .section-block {
      @apply px-[38px];
    }

    .how-section {
      @apply mx-[38px] px-[35px];
    }

    .dashboard-page,
    .search-page,
    .detail-page {
      @apply px-[30px];
    }
  }
}
`

fs.writeFileSync(dest, css)
console.log("Wrote", dest.pathname, "chars", css.length, "lines", css.split("\n").length)
