import { infoPages } from "./infoStory.js";

const infoModal = document.getElementById("infoModal");
const infoModalOverlay = document.getElementById("infoModalOverlay");
const infoModalClose = document.getElementById("infoModalClose");
const infoModalTitle = document.getElementById("infoModalTitle");
const infoModalBody = document.getElementById("infoModalBody");

const infoLinks = document.querySelectorAll("[data-info-page]");

const isValidPage = (pageId) => Boolean(infoPages[pageId]);

function renderInfoPage(pageId) {
  const page = infoPages[pageId];

  infoModalTitle.textContent = page.title;
  infoModalBody.innerHTML = page.body;
}

function openInfoModal(pageId) {
  if (!isValidPage(pageId)) return;

  renderInfoPage(pageId);

  infoModal.classList.add("info-modal--open");
  infoModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("info-modal-open");

  infoModalClose.focus();
}

function closeInfoModal() {
  infoModal.classList.remove("info-modal--open");
  infoModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("info-modal-open");

  if (window.location.hash) {
    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  }
}

infoLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!isValidPage(link.dataset.infoPage)) return;
    event.preventDefault();
    window.location.hash = link.dataset.infoPage;
  });
});

infoModalClose.addEventListener("click", closeInfoModal);

infoModalOverlay.addEventListener("click", closeInfoModal);

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    infoModal.classList.contains("info-modal--open")
  ) {
    closeInfoModal();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const pageId = window.location.hash.replace("#", "");
  console.log('DOM Loaded');

  if (isValidPage(pageId)) {
    openInfoModal(pageId);
  }
});

window.addEventListener("hashchange", () => {
  const pageId = window.location.hash.replace("#", "");
console.log('Hash change');
  if (isValidPage(pageId)) {
    openInfoModal(pageId);
  } else {
    closeInfoModal();
  }
});