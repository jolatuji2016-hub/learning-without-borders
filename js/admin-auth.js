
// =====================================
// ADMIN AUTHENTICATION PROTECTION
// LEARNING WITHOUT BORDERS
// =====================================

async function protectAdminPage() {
    try {
        const {
            data: { session },
            error
        } = await supabaseClient.auth.getSession();

        if (error || !session) {
            window.location.href = "admin.html";
            return false;
        }

        const response = await fetch(
            `${SUPABASE_URL}/functions/v1/manage-worksheets`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${session.access_token}`,
                    "apikey": SUPABASE_KEY
                },
                body: JSON.stringify({
                    action: "list_worksheets"
                })
            }
        );

        if (!response.ok) {
            console.error("Admin verification failed:", await response.text());
            window.location.href = "admin.html";
            return false;
        }

        return true;

    } catch (error) {
        console.error("Authentication error:", error);
        window.location.href = "admin.html";
        return false;
    }
}

