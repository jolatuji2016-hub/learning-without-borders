
// =====================================
// ADMIN AUTHENTICATION PROTECTION
// LEARNING WITHOUT BORDERS
// =====================================

async function protectAdminPage() {
    const {
        data: { session },
        error
    } = await supabaseClient.auth.getSession();

    if (error || !session) {
        window.location.href = "Admin.html";
        return false;
    }

    const { data, error: adminError } = await supabaseClient
        .from("admin_users")
        .select("user_id")
        .eq("user_id", session.user.id)
        .maybeSingle();

    if (adminError || !data) {
        await supabaseClient.auth.signOut();
        window.location.href = "Admin.html";
        return false;
    }

    return true;
}
