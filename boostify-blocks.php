<?php

/**
 * Plugin Name:       Boostify Blocks
 * Description:       Boostify Blocks offers an extensive library of customizable blocks that seamlessly integrate with the Gutenberg editor
 * Requires at least: 5.8
 * Requires PHP:      7.3
 * Version:           1.1.13
 * Author:            Boostify
 * Author URI:        https://boostify.com/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       boostify-blocks
 *
 * @package           Boostify-Blocks
 */

defined('ABSPATH') || exit;

// Define Constants.
define('BOOSTIFY_BLOCKS_UNIQUE_NAME', 'boostify-blocks');

define('BOOSTIFY_BLOCKS_VERSION', '1.1.13');

define('BOOSTIFY_BLOCKS_FILE', __FILE__);
define('BOOSTIFY_BLOCKS_PLUGIN_BASE', plugin_basename(BOOSTIFY_BLOCKS_FILE));
define('BOOSTIFY_BLOCKS_PATH', plugin_dir_path(BOOSTIFY_BLOCKS_FILE));
define('BOOSTIFY_BLOCKS_URI', plugins_url('/', BOOSTIFY_BLOCKS_FILE));
define('BOOSTIFY_BLOCKS_BUILD_PATH', __DIR__ . '/build');
define('BOOSTIFY_BLOCKS_WEBSITE_URL', 'https://woostifyblocks.com/');
define('BOOSTIFY_BLOCKS_DOCS_URL', BOOSTIFY_BLOCKS_WEBSITE_URL . 'docs/');

if ( ! defined( 'BOOSTIFY_BLOCKS_WAITLIST_WEBHOOK' ) ) {
	define( 'BOOSTIFY_BLOCKS_WAITLIST_WEBHOOK', 'https://woostify.com/?fluentcrm=1&route=contact&hash=dbdb3c05-0599-4095-8980-e1e830f4b169' );
}



require plugin_dir_path(__FILE__) . 'includes/wcb-custom-funcs.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-local-fonts.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-hooks.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-all-patterns-data.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-enqueue-scripts.php';
require plugin_dir_path(__FILE__) . 'includes/woo/index.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-dashboard-settings-options.php';
require plugin_dir_path(__FILE__) . 'includes/classes/class-wcb-post-assets.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-ajax-for-dashboard-page.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-ajax-for-pattern-favorites.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-blocks-render-callback.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-register-blocks.php';
require plugin_dir_path(__FILE__) . 'includes/wcb-menu-page.php';
require plugin_dir_path(__FILE__) . 'includes/classes/class-wcb-display-conditions.php';
require plugin_dir_path(__FILE__) . 'includes/classes/class-wcb-site-visibility.php';
require plugin_dir_path(__FILE__) . 'includes/blocks/block-accordion/class-wcb-accordion-schema.php';

// end
