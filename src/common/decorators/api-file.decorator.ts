import { ApiBody } from '@nestjs/swagger';

export function ApiFileUpload(fieldName = 'file'): MethodDecorator {
  return ApiBody({
    schema: {
      type: 'object',
      required: [fieldName],
      properties: {
        [fieldName]: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  });
}

export function ApiFileUploadWithFields(
  fileField = 'file',
  extraFields: Record<string, { type: string; example?: string; description?: string }> = {},
): MethodDecorator {
  return ApiBody({
    schema: {
      type: 'object',
      required: [fileField, ...Object.keys(extraFields)],
      properties: {
        [fileField]: {
          type: 'string',
          format: 'binary',
        },
        ...Object.fromEntries(
          Object.entries(extraFields).map(([key, value]) => [
            key,
            {
              type: value.type,
              example: value.example,
              description: value.description,
            },
          ]),
        ),
      },
    },
  });
}
