import { describe, expect, it } from 'vitest';

import { buildCustomerSearchFilter } from './customer-search-filter.js';

describe('buildCustomerSearchFilter', () => {
    it('returns undefined for a blank term', () => {
        expect(buildCustomerSearchFilter('')).toBeUndefined();
        expect(buildCustomerSearchFilter('   ')).toBeUndefined();
    });

    it('matches a single word against the first name, last name, email and phone', () => {
        expect(buildCustomerSearchFilter('Jane')).toEqual({
            _or: [
                { firstName: { contains: 'Jane' } },
                { lastName: { contains: 'Jane' } },
                { emailAddress: { contains: 'Jane' } },
                { phoneNumber: { contains: 'Jane' } },
            ],
        });
    });

    it('trims the term before matching it', () => {
        expect(buildCustomerSearchFilter('  Doe ')).toEqual({
            _or: [
                { firstName: { contains: 'Doe' } },
                { lastName: { contains: 'Doe' } },
                { emailAddress: { contains: 'Doe' } },
                { phoneNumber: { contains: 'Doe' } },
            ],
        });
    });

    it('matches a full name across the first and last name fields', () => {
        expect(buildCustomerSearchFilter('Jane Doe')).toEqual({
            _or: [
                { _and: [{ firstName: { contains: 'Jane' } }, { lastName: { contains: 'Doe' } }] },
                { firstName: { contains: 'Jane Doe' } },
                { lastName: { contains: 'Jane Doe' } },
                { emailAddress: { contains: 'Jane Doe' } },
                { phoneNumber: { contains: 'Jane Doe' } },
            ],
        });
    });

    it('keeps everything after the first word together as the last name', () => {
        expect(buildCustomerSearchFilter('Jane van Doe')).toEqual({
            _or: [
                { _and: [{ firstName: { contains: 'Jane' } }, { lastName: { contains: 'van Doe' } }] },
                { firstName: { contains: 'Jane van Doe' } },
                { lastName: { contains: 'Jane van Doe' } },
                { emailAddress: { contains: 'Jane van Doe' } },
                { phoneNumber: { contains: 'Jane van Doe' } },
            ],
        });
    });
});
