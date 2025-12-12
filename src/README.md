# Source Code Structure

Deze applicatie gebruikt **Vertical Slicing** voor code organisatie. In plaats van code te organiseren per technische laag (components, services, types), organiseren we per feature/domein.

## Folderstructuur

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── features/              # Feature-based vertical slices
│   └── example-feature/   # Example feature slice
│       ├── components/    # Feature-specific components
│       ├── hooks/         # Feature-specific hooks
│       ├── services/      # Feature-specific API/business logic
│       ├── types/         # Feature-specific types
│       └── index.ts       # Barrel export
└── shared/                # Shared code across features
    ├── components/        # Reusable UI components
    ├── hooks/             # Reusable hooks
    ├── lib/               # Utility functions
    └── types/             # Global types
```

## Vertical Slicing Voordelen

1. **Feature Cohesie**: Alle code voor een feature zit bij elkaar
2. **Makkelijke Navigatie**: Ontwikkelaars kunnen snel alle gerelateerde code vinden
3. **Betere Testbaarheid**: Features kunnen onafhankelijk getest worden
4. **Schaalbaarheid**: Nieuwe features kunnen toegevoegd worden zonder bestaande code te beïnvloeden
5. **Team Autonomie**: Teams kunnen werken aan specifieke features zonder conflicten

## Wanneer Shared vs Feature

### Gebruik `shared/` voor:

- UI componenten die in meerdere features gebruikt worden
- Utility functies die algemeen toepasbaar zijn
- Globale types en interfaces
- Algemene hooks (useLocalStorage, useDebounce, etc.)

### Gebruik `features/` voor:

- Business logic specifiek voor een domein
- Componenten die alleen in die feature gebruikt worden
- API calls en data transformaties voor die feature
- Types die specifiek zijn voor die feature

## Voorbeeld Feature Structuur

Elke feature bevat:

- `components/` - React componenten voor deze feature
- `hooks/` - Custom hooks voor deze feature
- `services/` - API calls en business logic
- `types/` - TypeScript types voor deze feature
- `index.ts` - Barrel export voor clean imports
