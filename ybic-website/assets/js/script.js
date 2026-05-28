function showTab(event, tabId) {

    // hide all contents
    const contents = document.querySelectorAll('.tab-content');

    contents.forEach(content => {
        content.classList.remove('active');
    });

    // remove active from buttons
    const buttons = document.querySelectorAll('.tab-btn');

    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // show selected content
    document.getElementById(tabId).classList.add('active');

    // activate clicked button
    event.currentTarget.classList.add('active');
}