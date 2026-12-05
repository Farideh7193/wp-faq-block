<?php
/**
 * Server-side renderer for the FAQ Accordion block.
 *
 * @package FaqAccordion
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block content (empty, the block is dynamic).
 * @var WP_Block $block      Block instance.
 */

$items          = isset( $attributes['items'] ) && is_array( $attributes['items'] ) ? $attributes['items'] : array();
$allow_multiple = ! isset( $attributes['allowMultiple'] ) || (bool) $attributes['allowMultiple'];

// Drop empty pairs so an unfinished draft never renders a blank row or invalid schema.
$items = array_values(
	array_filter(
		$items,
		static function ( $item ) {
			return is_array( $item )
				&& isset( $item['question'], $item['answer'] )
				&& '' !== trim( (string) $item['question'] )
				&& '' !== trim( (string) $item['answer'] );
		}
	)
);

if ( empty( $items ) ) {
	return;
}

$wrapper_attributes = get_block_wrapper_attributes( array( 'class' => 'faq-accordion' ) );
$group_name         = 'faq-accordion-' . wp_unique_id();

$schema = array(
	'@context'   => 'https://schema.org',
	'@type'      => 'FAQPage',
	'mainEntity' => array(),
);

?>
<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php foreach ( $items as $item ) : ?>
		<details class="faq-accordion__item"<?php echo $allow_multiple ? '' : ' name="' . esc_attr( $group_name ) . '"'; ?>>
			<summary class="faq-accordion__question">
				<?php echo esc_html( $item['question'] ); ?>
			</summary>
			<div class="faq-accordion__answer">
				<?php echo wp_kses_post( wpautop( $item['answer'] ) ); ?>
			</div>
		</details>
		<?php
		$schema['mainEntity'][] = array(
			'@type'          => 'Question',
			'name'           => wp_strip_all_tags( $item['question'] ),
			'acceptedAnswer' => array(
				'@type' => 'Answer',
				'text'  => wp_strip_all_tags( $item['answer'] ),
			),
		);
	endforeach;
	?>
	<script type="application/ld+json"><?php echo wp_json_encode( $schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></script>
</div>
