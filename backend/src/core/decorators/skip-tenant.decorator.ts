import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_TENANT_KEY = 'skipTenant';
export const SkipTenant = () => SetMetadata(IS_PUBLIC_TENANT_KEY, true);
