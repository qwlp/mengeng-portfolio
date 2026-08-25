const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      reveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(element => reveal.observe(element));

const filters = document.querySelectorAll('.filters button');
const projects = document.querySelectorAll('.project');

filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  projects.forEach(project => {
    const matches = button.dataset.filter === 'all' || project.dataset.category === button.dataset.filter;
    project.classList.toggle('hidden', !matches);
  });
}));

const cursor = document.querySelector('.cursor');
window.addEventListener('pointermove', event => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});
document.querySelectorAll('a, button').forEach(item => {
  item.addEventListener('mouseenter', () => { cursor.style.width = '34px'; cursor.style.height = '34px'; });
  item.addEventListener('mouseleave', () => { cursor.style.width = '10px'; cursor.style.height = '10px'; });
});

document.getElementById('year').textContent = new Date().getFullYear();
