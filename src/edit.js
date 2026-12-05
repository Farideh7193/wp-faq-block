import { __ } from '@wordpress/i18n';
import {
	Button,
	PanelBody,
	TextareaControl,
	TextControl,
	ToggleControl,
	ToolbarButton,
	ToolbarGroup,
} from '@wordpress/components';
import {
	BlockControls,
	InspectorControls,
	useBlockProps,
} from '@wordpress/block-editor';

const emptyItem = () => ( { question: '', answer: '' } );

export default function Edit( { attributes, setAttributes } ) {
	const { items, allowMultiple } = attributes;
	const blockProps = useBlockProps( { className: 'faq-accordion-editor' } );

	const updateItem = ( index, key, value ) => {
		const next = items.map( ( item, i ) =>
			i === index ? { ...item, [ key ]: value } : item
		);
		setAttributes( { items: next } );
	};

	const addItem = () => setAttributes( { items: [ ...items, emptyItem() ] } );

	const removeItem = ( index ) =>
		setAttributes( { items: items.filter( ( _item, i ) => i !== index ) } );

	const moveItem = ( index, direction ) => {
		const target = index + direction;
		if ( target < 0 || target >= items.length ) {
			return;
		}
		const next = [ ...items ];
		[ next[ index ], next[ target ] ] = [ next[ target ], next[ index ] ];
		setAttributes( { items: next } );
	};

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton onClick={ addItem }>
						{ __( 'Add question', 'faq-accordion' ) }
					</ToolbarButton>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Behaviour', 'faq-accordion' ) }>
					<ToggleControl
						label={ __(
							'Allow multiple open answers',
							'faq-accordion'
						) }
						help={
							allowMultiple
								? __(
										'Visitors can expand several answers at once.',
										'faq-accordion'
								  )
								: __(
										'Opening one answer closes the others.',
										'faq-accordion'
								  )
						}
						checked={ allowMultiple }
						onChange={ ( value ) =>
							setAttributes( { allowMultiple: value } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Structured data', 'faq-accordion' ) }>
					<p>
						{ __(
							'Questions and answers are also written as FAQPage JSON-LD so search engines can show them as rich results.',
							'faq-accordion'
						) }
					</p>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ items.length === 0 && (
					<p className="faq-accordion-editor__empty">
						{ __(
							'No questions yet. Add the first one.',
							'faq-accordion'
						) }
					</p>
				) }

				{ items.map( ( item, index ) => (
					<div className="faq-accordion-editor__item" key={ index }>
						<div className="faq-accordion-editor__item-header">
							<span className="faq-accordion-editor__index">
								{ index + 1 }
							</span>
							<div className="faq-accordion-editor__actions">
								<Button
									variant="tertiary"
									disabled={ index === 0 }
									onClick={ () => moveItem( index, -1 ) }
									label={ __( 'Move up', 'faq-accordion' ) }
									showTooltip
									icon="arrow-up-alt2"
								/>
								<Button
									variant="tertiary"
									disabled={ index === items.length - 1 }
									onClick={ () => moveItem( index, 1 ) }
									label={ __( 'Move down', 'faq-accordion' ) }
									showTooltip
									icon="arrow-down-alt2"
								/>
								<Button
									variant="tertiary"
									isDestructive
									onClick={ () => removeItem( index ) }
									label={ __(
										'Remove question',
										'faq-accordion'
									) }
									showTooltip
									icon="trash"
								/>
							</div>
						</div>
						<TextControl
							label={ __( 'Question', 'faq-accordion' ) }
							value={ item.question }
							onChange={ ( value ) =>
								updateItem( index, 'question', value )
							}
						/>
						<TextareaControl
							label={ __( 'Answer', 'faq-accordion' ) }
							value={ item.answer }
							onChange={ ( value ) =>
								updateItem( index, 'answer', value )
							}
							rows={ 3 }
						/>
					</div>
				) ) }

				<Button variant="secondary" onClick={ addItem }>
					{ __( 'Add question', 'faq-accordion' ) }
				</Button>
			</div>
		</>
	);
}
