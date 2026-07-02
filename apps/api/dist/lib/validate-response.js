export function validateResponse(data, schema) {
    const result = schema.safeParse(data);
    if (!result.success) {
        const error = new Error('Response validation failed');
        error.type = 'response_validation_failed';
        error.issues = result.error.format();
        throw error;
    }
    return result.data;
}
