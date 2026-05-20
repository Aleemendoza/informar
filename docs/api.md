# API base

## Publico

- `GET /api/v1/home`
- `GET /api/v1/articles`
- `GET /api/v1/articles/:slug`
- `GET /api/v1/articles/:id/related`
- `GET /api/v1/categories/:slug`
- `GET /api/v1/municipalities/:slug`
- `GET /api/v1/map/items`
- `GET /api/v1/alerts/active`
- `GET /api/v1/search`

## Admin

- `POST /api/v1/admin/articles`
- `PATCH /api/v1/admin/articles/:id`
- `POST /api/v1/admin/articles/:id/submit-review`
- `POST /api/v1/admin/articles/:id/approve`
- `POST /api/v1/admin/articles/:id/publish`
- `POST /api/v1/admin/articles/:id/schedule`
- `POST /api/v1/admin/alerts`
- `POST /api/v1/admin/media/upload`
- `GET /api/v1/admin/analytics/overview`

## IA

- `POST /api/v1/ai/articles/:id/summarize`
- `POST /api/v1/ai/articles/:id/headlines`
- `POST /api/v1/ai/articles/:id/seo`
- `POST /api/v1/ai/articles/:id/tags`
- `POST /api/v1/ai/articles/:id/entities`
- `POST /api/v1/ai/articles/:id/social-snippets`

