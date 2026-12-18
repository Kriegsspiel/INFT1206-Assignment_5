/*
Name: Olivier J.R Blot-Fouche
File: main.js
Date: 17 December 2026
Description: Handles comment visibility and submission.
*/

// functionality for showing/hiding the comments section

const showHideBtn = document.querySelector('.show-hide');
const commentWrapper = document.querySelector('.comment-wrapper');

commentWrapper.style.display = 'none';

showHideBtn.onclick = function() {
  const expanded = showHideBtn.getAttribute('aria-expanded') === 'true';

  showHideBtn.setAttribute('aria-expanded', String(!expanded));

  if (expanded) {
    showHideBtn.textContent = 'Show comments';
    commentWrapper.style.display = 'none';
  } else {
    showHideBtn.textContent = 'Hide comments';
    commentWrapper.style.display = 'block';
  }
};
// functionality for adding a new comment via the comments form

const form = document.querySelector('.comment-form');
const nameField = document.querySelector('#name');
const commentField = document.querySelector('#comment');
const list = document.querySelector('.comment-container');

form.onsubmit = function(e) {
  e.preventDefault();
  submitComment();
};

function submitComment() {
  const listItem = document.createElement('li');
  const namePara = document.createElement('p');
  const commentPara = document.createElement('p');
  const nameValue = nameField.value;
  const commentValue = commentField.value;

  namePara.textContent = nameValue;
  commentPara.textContent = commentValue;

  list.appendChild(listItem);
  listItem.appendChild(namePara);
  listItem.appendChild(commentPara);

  nameField.value = '';
  commentField.value = '';
}
