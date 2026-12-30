
// =====================================
// LEARNING WITHOUT BORDERS
// SHARED ADMIN FUNCTIONS
// =====================================

// MOBILE SIDEBAR

function toggleSidebar() {
    const sidebar = document.getElementById("adminSidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (!sidebar) return;

    sidebar.classList.toggle("open");

    if (overlay) {
        overlay.classList.toggle("hidden");
    }
}

function closeSidebar() {
    const sidebar = document.getElementById("adminSidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (sidebar) {
        sidebar.classList.remove("open");
    }

    if (overlay) {
        overlay.classList.add("hidden");
    }
}

// CLOSE SIDEBAR AFTER CLICKING A LINK

document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".sidebar-menu a");

    links.forEach(link => {
        link.addEventListener("click", closeSidebar);
    });
});

// HIGHLIGHT CURRENT PAGE

document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".sidebar-menu a").forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
});
