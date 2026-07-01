# 08 - Frontend

## Frontend Goal

The LifeOS frontend should feel calm, fast, and serious. It is a daily workspace, not a marketing website.

The interface should make connected information easy to understand without overwhelming the user.

## Design Personality

LifeOS should feel:

- Focused.
- Quiet.
- Professional.
- Dense but readable.
- Modern without being trendy.
- Built for repeated daily use.

Avoid:

- Excessive gradients.
- Decorative dashboards with no action value.
- Huge hero sections inside the app.
- Gamification that trivializes serious work.
- AI-generated visual clutter.

## Layout

Recommended app shell:

- Left sidebar for main sections.
- Top bar for search, quick capture, and account controls.
- Main content area.
- Optional right panel for linked objects, metadata, or AI help.

## Core Screens

### Home

Shows:

- Today focus.
- Active projects.
- Due tasks.
- Learning reviews.
- Recent notes.
- Finance summary.

### Entity Detail Page

Every major object should use a consistent detail pattern:

- Header.
- Status and metadata.
- Main content.
- Linked objects.
- Activity.
- AI assistance.
- Actions.

### Search

Search should be global and fast.

Results should show:

- Entity type.
- Title.
- Snippet.
- Linked context.
- Updated date.

### Quick Capture

The user should be able to quickly create:

- Note.
- Task.
- Resource.
- Idea.
- Transaction.

Quick capture should allow later organization.

## Component System

Important components:

- AppShell
- Sidebar
- CommandMenu
- EntityHeader
- EntityLinkList
- StatusBadge
- RelationshipPicker
- TagInput
- SearchResult
- Timeline
- TaskList
- MetricCard
- ReviewQueue
- AIOutputPanel

## Interaction Principles

- Actions should be obvious.
- Saving should feel reliable.
- Empty states should offer a useful next action.
- Linked objects should be visible without taking over the page.
- Forms should support keyboard-friendly workflows.
- Mobile should preserve core actions even if secondary panels collapse.

## Responsive Design

Desktop is the primary workspace, but mobile browser support is required.

Mobile behavior:

- Sidebar collapses.
- Right panels become drawers.
- Tables become lists.
- Quick capture remains prominent.
- Search remains accessible.

## Accessibility

Requirements:

- Keyboard navigation.
- Visible focus states.
- Semantic HTML.
- Sufficient contrast.
- Form labels.
- Error messages tied to fields.
- No essential interaction should depend only on hover.

## Loading and Error States

Every async screen should define:

- Loading state.
- Empty state.
- Error state.
- Permission state.

Errors should be specific enough to act on.

## Frontend Performance

Use:

- Pagination.
- Server components where useful.
- Skeletons for loading.
- Debounced search.
- Lazy loading for heavy panels.

Avoid:

- Loading entire graph views by default.
- Rendering huge relationship lists without pagination.
- Running AI actions on page load.

