import '@fontsource-variable/geist';
import 'material-symbols/outlined.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import type { ComponentType, ReactNode } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

const appName = 'LyneFox';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    progress: {
        color: '#0066ff',
    },
    resolve: (name) => {
        const pages = import.meta.glob('./pages/**/*.tsx', {
            eager: true,
        }) as Record<
            string,
            { default: ComponentType<Record<string, unknown>> }
        >;

        const page = pages[`./pages/${name}.tsx`];

        if (!page) {
            throw new Error(`Page not found: ${name}`);
        }

        const Component = page.default as ComponentType<
            Record<string, unknown>
        > & {
            layout?: (content: ReactNode) => ReactNode;
        };

        if (name.startsWith('Admin/')) {
            Component.layout = (content: ReactNode) => (
                <LayoutApp>{content}</LayoutApp>
            );
        }

        return Component;
    },
    setup({ el, App, props }) {
        createRoot(el as HTMLElement).render(<App {...props} />);
    },
});
