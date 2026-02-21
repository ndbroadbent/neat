/**
 * Seed demo data for local development
 * Run: bun run scripts/seed-demo.ts
 */
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { nanoid } from 'nanoid';
import { forms } from '../src/lib/server/db/schema';

const sqlite = new Database('./data/neat.db');
const db = drizzle(sqlite);

const demoForms = [
	{
		id: nanoid(),
		fizzyCardId: 'demo-001',
		fizzyCardNumber: 1,
		fizzyBoardId: 'demo-board',
		title: 'Choose database for monitoring service',
		summary:
			'The new monitoring service needs persistent storage. Each option has tradeoffs for our scale.',
		context: 'infrastructure',
		priority: 2,
		schema: {
			type: 'object' as const,
			required: ['choice'],
			properties: {
				choice: {
					type: 'string' as const,
					title: 'Which database?',
					enum: ['PostgreSQL', 'SQLite', 'Redis', 'TimescaleDB']
				},
				notes: {
					type: 'string' as const,
					title: 'Any additional context?'
				}
			}
		},
		uiSchema: {
			choice: { 'ui:components': { selectWidget: 'radioWidget' as const } },
			notes: { 'ui:components': { textWidget: 'textareaWidget' as const } }
		}
	},
	{
		id: nanoid(),
		fizzyCardId: 'demo-002',
		fizzyCardNumber: 2,
		fizzyBoardId: 'demo-board',
		title: 'Review PR #42: Add dark mode support',
		summary:
			"I've implemented dark mode with CSS custom properties. Need your eyes on the color palette choices.",
		context: 'matchcraft',
		priority: 1,
		references: [
			{ label: 'Pull Request', url: 'https://github.com/example/repo/pull/42', type: 'link' },
			{ label: 'Design Spec', url: 'https://figma.com/example', type: 'doc' }
		],
		schema: {
			type: 'object' as const,
			required: ['approval'],
			properties: {
				approval: {
					type: 'string' as const,
					title: 'Does this look good?',
					enum: ['Approve', 'Request changes', 'Need more context']
				},
				feedback: {
					type: 'string' as const,
					title: 'Feedback (optional)'
				}
			}
		},
		uiSchema: {
			approval: { 'ui:components': { selectWidget: 'radioWidget' as const } },
			feedback: { 'ui:components': { textWidget: 'textareaWidget' as const } }
		}
	},
	{
		id: nanoid(),
		fizzyCardId: 'demo-003',
		fizzyCardNumber: 3,
		fizzyBoardId: 'demo-board',
		title: 'Quick question about API naming',
		summary: 'Naming the new endpoint. Both work, just need your preference.',
		context: 'infrastructure',
		priority: 0,
		schema: {
			type: 'object' as const,
			required: ['choice'],
			properties: {
				choice: {
					type: 'string' as const,
					title: 'Which naming convention?',
					enum: ['/api/v1/forms', '/api/forms/v1', "Don't care, you pick"]
				}
			}
		},
		uiSchema: {
			choice: { 'ui:components': { selectWidget: 'radioWidget' as const } }
		}
	},
	{
		id: nanoid(),
		fizzyCardId: 'demo-004',
		fizzyCardNumber: 4,
		fizzyBoardId: 'demo-board',
		title: 'Deploy new monitoring stack',
		summary: "Everything's ready. Just need you to confirm we should proceed with the rollout.",
		context: 'infrastructure',
		priority: 3,
		onSubmit: 'close',
		schema: {
			type: 'object' as const,
			properties: {
				confirm: {
					type: 'boolean' as const,
					title: 'Ready to deploy?',
					default: true
				}
			}
		},
		uiSchema: {}
	},
	{
		id: nanoid(),
		fizzyCardId: 'demo-005',
		fizzyCardNumber: 5,
		fizzyBoardId: 'demo-board',
		title: 'Game feel feedback needed',
		summary:
			"I've tweaked the match-3 animations. Need your gut reaction on whether the timing feels right.",
		context: 'matchcraft',
		priority: 2,
		schema: {
			type: 'object' as const,
			required: ['feeling'],
			properties: {
				feeling: {
					type: 'string' as const,
					title: 'How does it feel?',
					enum: ['Perfect!', 'Too fast', 'Too slow', 'Almost there, minor tweak needed']
				},
				details: {
					type: 'string' as const,
					title: 'Specific feedback?'
				}
			}
		},
		uiSchema: {
			feeling: { 'ui:components': { selectWidget: 'radioWidget' as const } },
			details: { 'ui:components': { textWidget: 'textareaWidget' as const } }
		}
	}
];

async function seed() {
	console.log('🌱 Seeding demo data...\n');

	// Clear existing demo forms
	sqlite.exec("DELETE FROM forms WHERE fizzy_card_id LIKE 'demo-%'");
	console.log('   Cleared existing demo forms');

	// Insert new demo forms
	for (const form of demoForms) {
		db.insert(forms).values({
			...form,
			status: 'pending',
			createdAt: new Date(),
			updatedAt: new Date()
		}).run();
		console.log(`   ✓ Created: "${form.title}"`);
	}

	console.log(`\n✅ Seeded ${demoForms.length} demo forms`);
	console.log('\nRun `bun run dev` and visit http://localhost:5173');
}

seed().catch(console.error);
