const links = document.querySelectorAll('.itemLinks');
const description = document.querySelectorAll('#descriptionContainer .description')

links.forEach(link => {
    link.addEventListener('click', function(e) {
        links.forEach(l => l.classList.remove('active'));
        const clickedLink = e.currentTarget;
        const position = clickedLink.getAttribute('data-pos');
        const transformValue = `translate3d(${position * 25}%, 0px, 0)`;
        document.querySelector("#wrapper,#co").style.transform = transformValue;
        clickedLink.classList.add('active');
        description.forEach(desc => desc.style.display = 'none');
        const activeDesc = document.querySelector(`#descriptionContainer .description[data-pos='${position}']`)
        if (activeDesc) {
            activeDesc.style.display = 'block';
        }
    });
});
if (links.length > 0) {
    links[0].classList.add('active');
};
if (description.length > 0) {
    description.forEach(desc => desc.style.display = 'none');
    description[0].style.display = 'block'};