import { createClient, OAuthStrategy } from '@wix/sdk';
import { products } from '@wix/stores';
import { currentCart } from '@wix/ecom';

// Use Vite's native environment variable parser
const clientId = import.meta.env.VITE_WIX_CLIENT_ID || '1795ff1a-2a41-4d75-b814-5d317392a47e';

export const WIX_STORES_APP_DEF_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';

export const wixClient = createClient({
  modules: {
    products,
    currentCart,
  },
  auth: OAuthStrategy({
    clientId,
  }),
});