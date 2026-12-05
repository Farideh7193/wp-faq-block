<?php
/**
 * Plugin Name:       FAQ Accordion Block
 * Description:       Accessible, server-rendered FAQ accordion block with FAQPage structured data.
 * Version:           1.0.0
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            Farideh Heidari
 * License:           MIT
 * Text Domain:       faq-accordion
 *
 * @package FaqAccordion
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register the block from its metadata so WordPress loads the compiled
 * assets and the render callback automatically.
 */
add_action(
	'init',
	static function () {
		register_block_type( __DIR__ );
	}
);

/**
 * Load translations for the block.
 */
add_action(
	'init',
	static function () {
		load_plugin_textdomain( 'faq-accordion', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
	}
);
