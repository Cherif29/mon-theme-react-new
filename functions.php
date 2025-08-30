<?php
// ======================
// PARTIE 1 : STYLES (MODIFIÉ - SEULEMENT POUR INDEX.PHP)
// ======================
function notre_approche_styles() {
    // Charger SEULEMENT sur la page d'accueil (index.php)
    if (is_front_page() || is_home()) {
        $css_path = get_template_directory() . '/assets/css/notre-approche.css';
        if (file_exists($css_path)) {
            wp_enqueue_style(
                'notre-approche-style',
                get_template_directory_uri() . '/assets/css/notre-approche.css',
                [],
                filemtime($css_path)
            );
        }
    }
}
add_action('wp_enqueue_scripts', 'notre_approche_styles');

function educational_section_styles() {
    // Charger SEULEMENT sur la page d'accueil (index.php)
    if (is_front_page() || is_home()) {
        $css_path = get_template_directory() . '/assets/css/educational-section.css';
        if (file_exists($css_path)) {
            wp_enqueue_style(
                'educational-section-style',
                get_template_directory_uri() . '/assets/css/educational-section.css',
                [],
                filemtime($css_path)
            );
        }
    }
}
add_action('wp_enqueue_scripts', 'educational_section_styles');

function smart_learn_styles() {
    // Charger SEULEMENT sur la page d'accueil (index.php)
    if (is_front_page() || is_home()) {
        $css_path = get_template_directory() . '/assets/css/SmartLearn.css';
        if (file_exists($css_path)) {
            wp_enqueue_style(
                'smart-learn-style',
                get_template_directory_uri() . '/assets/css/SmartLearn.css',
                [],
                filemtime($css_path)
            );
        }
    }
}
add_action('wp_enqueue_scripts', 'smart_learn_styles');

function statistics_display_styles() {
    // Charger SEULEMENT sur la page d'accueil (index.php)
    if (is_front_page() || is_home()) {
        $css_path = get_template_directory() . '/assets/css/statistics-display.css';
        if (file_exists($css_path)) {
            wp_enqueue_style(
                'statistics-display-style',
                get_template_directory_uri() . '/assets/css/statistics-display.css',
                [],
                filemtime($css_path)
            );
        }
    }
}
add_action('wp_enqueue_scripts', 'statistics_display_styles');

function galerie_multimedia_styles() {
    // Charger SEULEMENT sur la page d'accueil (index.php)
    if (is_front_page() || is_home()) {
        $css_path = get_template_directory() . '/assets/css/galerie-multimedia.css';
        if (file_exists($css_path)) {
            wp_enqueue_style(
                'galerie-multimedia-style',
                get_template_directory_uri() . '/assets/css/galerie-multimedia.css',
                [],
                filemtime($css_path)
            );
        }
    }
}
add_action('wp_enqueue_scripts', 'galerie_multimedia_styles');

function planning_ateliers_styles() {
    // Charger SEULEMENT sur la page d'accueil (index.php)
    if (is_front_page() || is_home()) {
        $css_path = get_template_directory() . '/assets/css/PlanningAteliers.css';
        if (file_exists($css_path)) {
            wp_enqueue_style(
                'planning-ateliers-style',
                get_template_directory_uri() . '/assets/css/PlanningAteliers.css',
                [],
                filemtime($css_path)
            );
        }
    }
}
add_action('wp_enqueue_scripts', 'planning_ateliers_styles');

// ======================
// STYLE GÉNÉRAL
// ======================
function smart_academy_scripts() {
    wp_enqueue_style('smart-academy-style', get_stylesheet_uri());

    $css_path = get_template_directory() . '/styles.css';
    if (file_exists($css_path)) {
        wp_enqueue_style(
            'smart-academy-landing',
            get_template_directory_uri() . '/styles.css',
            [],
            filemtime($css_path)
        );
    }
}
add_action('wp_enqueue_scripts', 'smart_academy_scripts');

// ======================
// STYLES HEADER DROPDOWN
// ======================
function header_dropdown_styles() {
    wp_add_inline_style('smart-academy-style', '
        /* Styles pour le dropdown du header */
        .dropdown {
            position: relative !important;
        }
        
        .dropdown-toggle {
            cursor: pointer !important;
            display: flex !important;
            align-items: center !important;
        }
        
        .dropdown-arrow {
            transition: transform 0.3s ease !important;
            margin-left: 4px !important;
        }
        
        .dropdown.active .dropdown-arrow {
            transform: rotate(180deg) !important;
        }
        
        .dropdown-menu {
            display: none !important;
            position: absolute !important;
            top: 100% !important;
            left: 0 !important;
            min-width: 180px !important;
            background: white !important;
            border: 1px solid #e5e7eb !important;
            border-radius: 8px !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
            z-index: 1000 !important;
            padding: 8px 0 !important;
            margin-top: 8px !important;
            flex-direction: column !important;
            opacity: 0 !important;
            visibility: hidden !important;
            transform: translateY(-10px) !important;
            transition: all 0.3s ease !important;
        }
        
        .dropdown.active .dropdown-menu {
            display: flex !important;
            opacity: 1 !important;
            visibility: visible !important;
            transform: translateY(0) !important;
        }
        
        .dropdown-item {
            display: block !important;
            padding: 12px 20px !important;
            color: #1f2937 !important;
            text-decoration: none !important;
            font-size: 15px !important;
            font-weight: 500 !important;
            transition: all 0.2s ease !important;
            white-space: nowrap !important;
        }
        
        .dropdown-item:hover {
            background: #f3f4f6 !important;
            color: #2563eb !important;
            padding-left: 24px !important;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .dropdown-menu {
                position: static !important;
                box-shadow: none !important;
                border: none !important;
                border-radius: 0 !important;
                background: #f8f9fa !important;
                margin-top: 0 !important;
                padding: 0 !important;
            }
            
            .dropdown-item {
                padding: 10px 15px !important;
                border-bottom: 1px solid #e9ecef !important;
            }
        }
    ');
}
add_action('wp_enqueue_scripts', 'header_dropdown_styles');

// ======================
// PARTIE 2 : SCRIPTS (MODIFIÉ - SEULEMENT POUR INDEX.PHP)
// ======================
function notre_approche_script() {
    // Charger SEULEMENT sur la page d'accueil (index.php)
    if (is_front_page() || is_home()) {
        wp_enqueue_script(
            'gsap',
            'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js',
            [],
            null,
            true
        );

        $script_path = get_template_directory() . '/src/components/notreApprocheAnimations.js';
        if (file_exists($script_path)) {
            wp_enqueue_script(
                'notre-approche-animation',
                get_template_directory_uri() . '/src/components/notreApprocheAnimations.js',
                ['gsap'],
                filemtime($script_path),
                true
            );
        }
    }
}
add_action('wp_enqueue_scripts', 'notre_approche_script');

// ======================
// PARTIE 3 : REACT (MODIFIÉ - COMPOSANTS SÉPARÉS PAR PAGE)
// ======================
function charger_scripts_react() {
    // React Core (version production) - chargé sur toutes les pages pour le footer et chatbot
    wp_enqueue_script('react', get_template_directory_uri() . '/assets/js/react.production.min.js', [], '17.0.2', true);
    wp_enqueue_script('react-dom', get_template_directory_uri() . '/assets/js/react-dom.production.min.js', ['react'], '17.0.2', true);

    // Pages où afficher le footer et chatbot SEULEMENT
    $footer_only_pages = ['kids', 'parents', 'partners', 'online', 'contact', 'about', 'get-started'];
    $is_footer_only_page = is_custom_page() && in_array(get_query_var('custom_page'), $footer_only_pages);

    // Page d'accueil : charge TOUS les composants (homepage + footer + chatbot)
    if ((is_front_page() || is_home()) && !$is_footer_only_page) {
        $react_components = [
            'notre-approche' => '/build/notreApproche.js',
            'educational-section' => '/build/educationalSection.js',
            'smart-learn' => '/build/SmartLearnSection.js',
            'statistics-display' => '/build/statisticsDisplay.js',
            'galerie-multimedia' => '/build/galerieMultimedia.js',
            'planning-ateliers' => '/build/planningAteliers.js'
        ];

        foreach ($react_components as $handle => $path) {
            $full_path = get_template_directory() . $path;
            if (file_exists($full_path)) {
                wp_enqueue_script(
                    $handle . '-script',
                    get_template_directory_uri() . $path,
                    ['react', 'react-dom'],
                    filemtime($full_path),
                    true
                );
            }
        }
    }

    // Footer : chargé sur page d'accueil ET pages spécifiques
    $should_load_footer = (is_front_page() || is_home()) || $is_footer_only_page;
    
    if ($should_load_footer) {
        $footer_path = get_template_directory() . '/build/SmartAcademyFooter.js';
        if (file_exists($footer_path)) {
            wp_enqueue_script(
                'smart-academy-footer',
                get_template_directory_uri() . '/build/SmartAcademyFooter.js',
                ['react', 'react-dom'],
                filemtime($footer_path),
                true
            );

            // Transmet des données au composant
            wp_localize_script('smart-academy-footer', 'smartAcademyData', [
                'pageId' => get_the_ID(),
                'pageSlug' => is_front_page() ? 'home' : get_query_var('custom_page'),
                'isHome' => is_front_page() || is_home(),
                'isFooterOnlyPage' => $is_footer_only_page,
                'nonce' => wp_create_nonce('wp_rest')
            ]);
        } else {
            error_log('SmartAcademyFooter.js non trouvé : ' . $footer_path);
        }
    }
}
add_action('wp_enqueue_scripts', 'charger_scripts_react', 20);

// ======================
// PARTIE 4 : INTÉGRATION DU FOOTER (MODIFIÉ)
// ======================
function smart_academy_footer_integration() {
    $footer_pages = ['kids', 'parents', 'partners', 'online', 'contact', 'about', 'get-started'];
    $should_show_footer = is_front_page() || is_home() || (is_custom_page() && in_array(get_query_var('custom_page'), $footer_pages));
    
    if ($should_show_footer) {
        // CSS intégré pour le footer
        wp_add_inline_style('smart-academy-style', '
            #smart-academy-footer-container {
                background: #1f2937;
                color: white;
                padding: 40px 0;
                margin-top: auto;
                width: 100%;
                min-height: 200px;
            }
            
            /* Assure que le footer reste en bas */
            body {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
            }
            
            #main-content {
                flex: 1;
            }
        ');

        // Conteneur et initialisation du footer
        add_action('wp_footer', function() {
            echo '<script>
                document.addEventListener("DOMContentLoaded", function() {
                    console.log("Initialisation du footer SmartAcademy...");
                    
                    // Vérifier si React et le composant sont disponibles
                    if (typeof React === "undefined") {
                        console.error("React non chargé");
                        return;
                    }
                    
                    if (typeof ReactDOM === "undefined") {
                        console.error("ReactDOM non chargé");
                        return;
                    }
                    
                    if (typeof SmartAcademyFooter === "undefined") {
                        console.error("SmartAcademyFooter component non trouvé");
                        return;
                    }
                    
                    var container = document.getElementById("smart-academy-footer-container");
                    if (!container) {
                        console.error("Conteneur footer non trouvé");
                        return;
                    }
                    
                    try {
                        ReactDOM.render(
                            React.createElement(SmartAcademyFooter, window.smartAcademyData || {}),
                            container
                        );
                        console.log("Footer SmartAcademy chargé avec succès");
                    } catch (error) {
                        console.error("Erreur lors du rendu du footer:", error);
                    }
                });
            </script>';
        }, 999);
    }
}
add_action('template_redirect', 'smart_academy_footer_integration');

// ======================
// PARTIE 5 : SHORTCODES (EXISTANT - COMPLET)
// ======================
function afficher_inscriptions() {
    $conn = new mysqli('localhost', 'root', '', 'monprojet_db');
    if ($conn->connect_error) {
        return "Erreur de connexion à la base de données.";
    }

    $result = $conn->query("SELECT child_name, atelier, location, date_atelier FROM inscriptions ORDER BY date_atelier DESC");

    if ($result->num_rows === 0) {
        return "Aucune inscription pour le moment.";
    }

    $html = "<h2>Liste des inscriptions</h2>";
    $html .= "<table style='width: 100%; border-collapse: collapse;'>";
    $html .= "<tr style='background: #f0f0f0;'>
                <th style='border:1px solid #ccc; padding:8px;'>Prénom</th>
                <th style='border:1px solid #ccc; padding:8px;'>Atelier</th>
                <th style='border:1px solid #ccc; padding:8px;'>Ville</th>
                <th style='border:1px solid #ccc; padding:8px;'>Date</th>
              </tr>";

    while ($row = $result->fetch_assoc()) {
        $html .= "<tr>
                    <td style='border:1px solid #ccc; padding:8px;'>" . esc_html($row['child_name']) . "</td>
                    <td style='border:1px solid #ccc; padding:8px;'>" . esc_html($row['atelier']) . "</td>
                    <td style='border:1px solid #ccc; padding:8px;'>" . esc_html($row['location']) . "</td>
                    <td style='border:1px solid #ccc; padding:8px;'>" . esc_html($row['date_atelier']) . "</td>
                  </tr>";
    }

    $html .= "</table>";
    $conn->close();

    return $html;
}
add_shortcode('liste_inscriptions', 'afficher_inscriptions');

// ======================
// PARTIE 6 : CHATBOT (MODIFIÉ - TOUTES LES PAGES)
// ======================
function charger_chatbot_dialogflow() {
    // Charger le chatbot sur TOUTES les pages (accueil + pages spécifiques)
    $chatbot_js = get_template_directory() . '/build/chatbotDialogflow.js';
    if (file_exists($chatbot_js)) {
        wp_enqueue_script(
            'chatbot-dialogflow',
            get_template_directory_uri() . '/build/chatbotDialogflow.js',
            ['react', 'react-dom'],
            filemtime($chatbot_js),
            true
        );

        add_action('wp_footer', function () {
            ?>
            <script>
                document.addEventListener('DOMContentLoaded', function() {
                    if (typeof initChatbotDialogflow === 'function') {
                        initChatbotDialogflow();
                    }
                });
            </script>
            <?php
        });
    }
}
add_action('wp_enqueue_scripts', 'charger_chatbot_dialogflow');

// ======================
// PARTIE 7 : REWRITE RULES (AJOUT ABOUT US)
// ======================
function add_custom_rewrite_rules() {
    add_rewrite_rule('^kids/?$', 'index.php?custom_page=kids', 'top');
    add_rewrite_rule('^parents/?$', 'index.php?custom_page=parents', 'top');
    add_rewrite_rule('^partners/?$', 'index.php?custom_page=partners', 'top');
    add_rewrite_rule('^online/?$', 'index.php?custom_page=online', 'top');
    add_rewrite_rule('^contact/?$', 'index.php?custom_page=contact', 'top');
    add_rewrite_rule('^about/?$', 'index.php?custom_page=about', 'top');
    add_rewrite_rule('^get-started/?$', 'index.php?custom_page=get-started', 'top');
}
add_action('init', 'add_custom_rewrite_rules');

function add_custom_query_vars($vars) {
    $vars[] = 'custom_page';
    return $vars;
}
add_filter('query_vars', 'add_custom_query_vars');

function custom_page_template_redirect() {
    $custom_page = get_query_var('custom_page');
    
    if ($custom_page) {
        $template_file = '';
        
        switch ($custom_page) {
            case 'kids':
                $template_file = 'page-kids.php';
                break;
            case 'parents':
                $template_file = 'page-parents.php';
                break;
            case 'partners':
                $template_file = 'page-partners.php';
                break;
            case 'online':
                $template_file = 'page-online.php';
                break;
            case 'contact':
                $template_file = 'page-contact.php';
                break;
            case 'about':
                $template_file = 'page-about.php';
                break;
            case 'get-started':
                $template_file = 'template-get-started.php';
                break;
        }
        
        if ($template_file && file_exists(get_template_directory() . '/' . $template_file)) {
            include(get_template_directory() . '/' . $template_file);
            exit;
        } else {
            global $wp_query;
            $wp_query->set_404();
            status_header(404);
            include(get_404_template());
            exit;
        }
    }
}
add_action('template_redirect', 'custom_page_template_redirect');

// ======================
// PARTIE 8 : FONCTIONS UTILITAIRES
// ======================
function is_custom_page($page_name = '') {
    $custom_page = get_query_var('custom_page');
    
    if (empty($page_name)) {
        return !empty($custom_page);
    }
    
    return $custom_page === $page_name;
}

function add_custom_body_classes($classes) {
    $custom_page = get_query_var('custom_page');
    
    if ($custom_page) {
        $classes[] = 'custom-page';
        $classes[] = 'custom-page-' . $custom_page;
        
        // Classe spéciale pour les pages avec footer seulement
        $footer_only_pages = ['kids', 'parents', 'partners', 'online', 'contact', 'about', 'get-started'];
        if (in_array($custom_page, $footer_only_pages)) {
            $classes[] = 'footer-only-page';
        }
    }
    
    // Ajouter classe pour la page d'accueil
    if (is_front_page() || is_home()) {
        $classes[] = 'home-page';
    }
    
    return $classes;
}
add_filter('body_class', 'add_custom_body_classes');

// ======================
// INITIALISATION FINALE
// ======================
function smart_academy_flush_rewrite() {
    if (get_option('smart_academy_flush_rewrite')) {
        flush_rewrite_rules();
        delete_option('smart_academy_flush_rewrite');
    }
}

function smart_academy_activation() {
    add_option('smart_academy_flush_rewrite', true);
    add_custom_rewrite_rules();
    flush_rewrite_rules();
}

// Hook d'activation du thème
add_action('after_switch_theme', 'smart_academy_activation');
add_action('init', 'smart_academy_flush_rewrite');

// ======================
// SUPPORT DU THÈME
// ======================
function smart_academy_theme_setup() {
    // Support des images à la une
    add_theme_support('post-thumbnails');
    
    // Support du titre automatique
    add_theme_support('title-tag');
    
    // Support des menus
    add_theme_support('menus');
    
    // Support HTML5
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Enregistrer les menus
    register_nav_menus(array(
        'primary' => __('Menu Principal', 'smart-academy'),
        'footer' => __('Menu Footer', 'smart-academy'),
    ));
}
add_action('after_setup_theme', 'smart_academy_theme_setup');

// ======================
// DEBUGGING ET LOGS
// ======================
function smart_academy_debug_info() {
    if (defined('WP_DEBUG') && WP_DEBUG) {
        error_log('Smart Academy Theme - Debug Info:');
        error_log('Is Front Page: ' . (is_front_page() ? 'Yes' : 'No'));
        error_log('Is Home: ' . (is_home() ? 'Yes' : 'No'));
        error_log('Is Custom Page: ' . (is_custom_page() ? get_query_var('custom_page') : 'No'));
        error_log('Current Page ID: ' . get_the_ID());
        
        // Vérifier les fichiers React
        $react_files = [
            '/build/SmartAcademyFooter.js',
            '/build/chatbotDialogflow.js',
            '/build/notreApproche.js',
            '/build/educationalSection.js'
        ];
        
        foreach ($react_files as $file) {
            $path = get_template_directory() . $file;
            error_log($file . ': ' . (file_exists($path) ? 'EXISTS' : 'MISSING'));
        }
    }
}
add_action('wp_footer', 'smart_academy_debug_info');

// ======================
// FORMULAIRE GET STARTED
// ======================
function process_get_started_form() {
    // Verify nonce
    if (!isset($_POST['get_started_nonce']) || !wp_verify_nonce($_POST['get_started_nonce'], 'get_started_form_nonce')) {
        wp_die('Security check failed');
    }

    // Sanitize and validate input
    $parent_name = sanitize_text_field($_POST['parent_name']);
    $email = sanitize_email($_POST['email']);
    $phone = sanitize_text_field($_POST['phone']);
    $child_name = sanitize_text_field($_POST['child_name']);
    $child_age = sanitize_text_field($_POST['child_age']);
    $program_interest = sanitize_text_field($_POST['program_interest']);
    $message = sanitize_textarea_field($_POST['message']);

    // Process the data (save to database, send email, etc.)
    // ...

    // Redirect after processing
    wp_redirect(home_url('/thank-you/'));
    exit;
}
add_action('admin_post_process_get_started_form', 'process_get_started_form');
add_action('admin_post_nopriv_process_get_started_form', 'process_get_started_form');
?>