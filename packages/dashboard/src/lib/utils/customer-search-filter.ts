/**
 * The shape of the `filter` input accepted by the `customers` list query. Kept structural so this
 * helper can be used from any of the dashboard screens that search customers.
 */
export type CustomerSearchFilter = {
    _or: Array<{
        _and?: Array<{ firstName?: StringOperators; lastName?: StringOperators }>;
        firstName?: StringOperators;
        lastName?: StringOperators;
        emailAddress?: StringOperators;
        phoneNumber?: StringOperators;
    }>;
};

type StringOperators = { contains: string };

/**
 * Builds the customer list filter for a dashboard search term.
 *
 * Every customer screen used to match the term against `lastName`, `emailAddress` and
 * `phoneNumber` only, each against the whole term, so searching for a customer's first name
 * returned nothing, and neither did searching for a full name.
 *
 * A single word is matched against first name, last name, email and phone. A term with several
 * words is also matched as "<first word> <rest>" against first name and last name, which is what
 * typing a full name looks like.
 */
export function buildCustomerSearchFilter(searchTerm: string): CustomerSearchFilter | undefined {
    const term = searchTerm.trim();

    if (!term) {
        return undefined;
    }

    const words = term.split(/\s+/);

    if (words.length === 1) {
        return {
            _or: [
                { firstName: { contains: term } },
                { lastName: { contains: term } },
                { emailAddress: { contains: term } },
                { phoneNumber: { contains: term } },
            ],
        };
    }

    const [firstName, ...rest] = words;

    return {
        _or: [
            { _and: [{ firstName: { contains: firstName } }, { lastName: { contains: rest.join(' ') } }] },
            { firstName: { contains: term } },
            { lastName: { contains: term } },
            { emailAddress: { contains: term } },
            { phoneNumber: { contains: term } },
        ],
    };
}
