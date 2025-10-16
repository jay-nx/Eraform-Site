// Get the post row container
const postRow = document.getElementById('postRow');

// Get the scroll buttons
const scrollLeftBtn = document.getElementById('scroll-left');
const scrollRightBtn = document.getElementById('scroll-right');

// How much to scroll with each click (in pixels)
const scrollAmount = 300;

// Scroll left button click event
scrollLeftBtn.addEventListener('click', () => {
  // Scroll the post row to the left smoothly
  postRow.scrollBy({
    left: -scrollAmount,
    behavior: 'smooth'
  });
});

// Scroll right button click event
scrollRightBtn.addEventListener('click', () => {
  // Scroll the post row to the right smoothly
  postRow.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
});

/* ========================================================
   Topic-pill "active" toggle
   - When a user clicks any element with class "topic-pill",
     this script removes .active from all pills and adds it
     to the clicked pill so it stays highlighted.
   - Safe: wrapped in DOMContentLoaded and checks for existence.
   ======================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const pills = document.querySelectorAll('.topic-pill');
  if (!pills || pills.length === 0) return; // nothing to do if no pills

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      // remove active from all
      pills.forEach(p => p.classList.remove('active'));
      // add active to the clicked pill
      pill.classList.add('active');
    });
  });
});
