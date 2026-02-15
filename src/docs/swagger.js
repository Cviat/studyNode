// OpenAPI спецификация для Swagger UI.
const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Order Management API',
    version: '1.0.0',
    description: 'Учебный REST API на Express со слоистой архитектурой'
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Local server'
    }
  ],
  tags: [
    { name: 'Users' },
    { name: 'Orders' }
  ],
  components: {
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          name: { type: 'string', example: 'Alex' }
        }
      },
      NewUser: {
        type: 'object',
        required: ['name'],
        properties: {
          name: { type: 'string', example: 'Alex' }
        }
      },
      Order: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          userId: { type: 'integer', example: 1 },
          price: { type: 'number', example: 120.5 }
        }
      },
      NewOrder: {
        type: 'object',
        required: ['userId', 'price'],
        properties: {
          userId: { type: 'integer', example: 1 },
          price: { type: 'number', example: 120.5 }
        }
      },
      UserTotal: {
        type: 'object',
        properties: {
          userId: { type: 'integer', example: 1 },
          total: { type: 'number', example: 120.5 }
        }
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          error: { type: 'string', example: 'User not found' }
        }
      }
    }
  },
  paths: {
    '/users': {
      get: {
        tags: ['Users'],
        summary: 'Получить всех пользователей',
        responses: {
          '200': {
            description: 'Список пользователей',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/User' }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['Users'],
        summary: 'Создать пользователя',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/NewUser' }
            }
          }
        },
        responses: {
          '201': {
            description: 'Пользователь создан',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/User' }
              }
            }
          },
          '400': {
            description: 'Ошибка валидации',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      }
    },
    '/users/{id}': {
      get: {
        tags: ['Users'],
        summary: 'Получить пользователя по ID',
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        responses: {
          '200': {
            description: 'Пользователь',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/User' }
              }
            }
          },
          '404': {
            description: 'Пользователь не найден',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      },
      delete: {
        tags: ['Users'],
        summary: 'Удалить пользователя и его заказы',
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        responses: {
          '200': {
            description: 'Пользователь удален',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string', example: 'User deleted successfully' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Пользователь не найден',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      }
    },
    '/users/{id}/orders': {
      get: {
        tags: ['Users'],
        summary: 'Получить заказы пользователя',
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        responses: {
          '200': {
            description: 'Список заказов пользователя',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Order' }
                }
              }
            }
          },
          '404': {
            description: 'Пользователь не найден',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      }
    },
    '/users/{id}/total': {
      get: {
        tags: ['Users'],
        summary: 'Получить общую сумму заказов пользователя',
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        responses: {
          '200': {
            description: 'Сумма заказов пользователя',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UserTotal' }
              }
            }
          },
          '404': {
            description: 'Пользователь не найден',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      }
    },
    '/orders': {
      get: {
        tags: ['Orders'],
        summary: 'Получить все заказы',
        responses: {
          '200': {
            description: 'Список заказов',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Order' }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['Orders'],
        summary: 'Создать заказ',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/NewOrder' }
            }
          }
        },
        responses: {
          '201': {
            description: 'Заказ создан',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Order' }
              }
            }
          },
          '400': {
            description: 'Ошибка валидации',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
