"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, Globe, Server, Monitor, Database } from "lucide-react"

export default function OAuthFlowDiagram() {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Google OAuth Flow - Схема документов и связей</h1>
        <p className="text-muted-foreground">Полная схема аутентификации между фронтендом и бекендом</p>
      </div>

      {/* Step 1: User clicks Google login */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Шаг 1: Пользователь нажимает "Войти через Google"
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white p-4 rounded-lg border">
            <Badge variant="outline" className="mb-2">
              Файл: app/login/page.jsx
            </Badge>
            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
              <div>const handleGoogleLogin = () =&gt; &#123;</div>
              <div className="ml-4 text-blue-600">window.location.href = "http://localhost:5000/api/auth/google"</div>
              <div>&#125;</div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Фронтенд перенаправляет пользователя на backend endpoint</p>
          </div>
          <div className="flex justify-center">
            <ArrowDown className="h-6 w-6 text-blue-600" />
          </div>
        </CardContent>
      </Card>

      {/* Step 2: Backend generates Google OAuth URL */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5" />
            Шаг 2: Backend генерирует Google OAuth URL
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg border">
              <Badge variant="outline" className="mb-2">
                Файл: backend/routes/auth.js
              </Badge>
              <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                <div>router.get("/google", (req, res) =&gt; &#123;</div>
                <div className="ml-4 text-green-600">const authUrl = generateOauth2Url()</div>
                <div className="ml-4 text-green-600">res.redirect(authUrl)</div>
                <div>&#125;)</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <Badge variant="outline" className="mb-2">
                Файл: backend/utils/googleAuth.js
              </Badge>
              <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                <div>export const generateOauth2Url = () =&gt;</div>
                <div className="ml-4 text-green-600">googleOauthClient.generateAuthUrl(&#123;</div>
                <div className="ml-8">scope: ["profile", "email"]</div>
                <div className="ml-4">&#125;)</div>
              </div>
            </div>
          </div>
          <div className="bg-yellow-100 p-3 rounded-lg">
            <p className="text-sm font-medium">Environment Variables:</p>
            <ul className="text-sm text-gray-700 mt-1">
              <li>• GOOGLE_CLIENT_ID</li>
              <li>• GOOGLE_CLIENT_SECRET</li>
              <li>• GOOGLE_REDIRECT_URL=http://localhost:5000/api/auth/google/callback</li>
            </ul>
          </div>
          <div className="flex justify-center">
            <ArrowDown className="h-6 w-6 text-green-600" />
          </div>
        </CardContent>
      </Card>

      {/* Step 3: User authenticates with Google */}
      <Card className="border-purple-200 bg-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Шаг 3: Пользователь аутентифицируется в Google
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white p-4 rounded-lg border text-center">
            <p className="font-medium">Google OAuth Server</p>
            <p className="text-sm text-gray-600 mt-2">
              Пользователь вводит логин/пароль Google и разрешает доступ к профилю
            </p>
            <div className="mt-3 p-2 bg-purple-100 rounded text-sm">
              Google перенаправляет обратно с authorization code
            </div>
          </div>
          <div className="flex justify-center">
            <ArrowDown className="h-6 w-6 text-purple-600" />
          </div>
        </CardContent>
      </Card>

      {/* Step 4: Google redirects to callback */}
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5" />
            Шаг 4: Google перенаправляет на callback endpoint
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white p-4 rounded-lg border">
            <Badge variant="outline" className="mb-2">
              URL: http://localhost:5000/api/auth/google/callback?code=...
            </Badge>
            <Badge variant="outline" className="mb-2">
              Файл: backend/routes/auth.js
            </Badge>
            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
              <div>router.get("/google/callback", async (req, res) =&gt; &#123;</div>
              <div className="ml-4 text-orange-600">const &#123; code &#125; = req.query</div>
              <div className="ml-4 text-orange-600">const ticket = await validateGoogleOauthCode(code)</div>
              <div className="ml-4 text-orange-600">const payload = ticket.getPayload()</div>
              <div>&#125;)</div>
            </div>
          </div>
          <div className="flex justify-center">
            <ArrowDown className="h-6 w-6 text-orange-600" />
          </div>
        </CardContent>
      </Card>

      {/* Step 5: Backend validates code and creates user */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Шаг 5: Backend валидирует код и создает/находит пользователя
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg border">
              <Badge variant="outline" className="mb-2">
                Валидация в googleAuth.js
              </Badge>
              <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                <div>const response = await</div>
                <div className="ml-4 text-red-600">googleOauthClient.getToken(code)</div>
                <div>const ticket = await</div>
                <div className="ml-4 text-red-600">googleOauthClient.verifyIdToken(...)</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <Badge variant="outline" className="mb-2">
                Работа с MongoDB
              </Badge>
              <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                <div>let user = await users.findOne(&#123;</div>
                <div className="ml-4 text-red-600">googleId: payload.sub</div>
                <div>&#125;)</div>
                <div>if (!user) &#123;</div>
                <div className="ml-4 text-red-600">// Создать нового пользователя</div>
                <div>&#125;</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <ArrowDown className="h-6 w-6 text-red-600" />
          </div>
        </CardContent>
      </Card>

      {/* Step 6: Backend creates JWT and redirects */}
      <Card className="border-indigo-200 bg-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5" />
            Шаг 6: Backend создает JWT токен и перенаправляет на фронтенд
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white p-4 rounded-lg border">
            <Badge variant="outline" className="mb-2">
              Создание JWT токена
            </Badge>
            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
              <div>const token = jwt.sign(&#123;</div>
              <div className="ml-4 text-indigo-600">userId: user._id,</div>
              <div className="ml-4 text-indigo-600">email: user.email</div>
              <div>&#125;, process.env.JWT_SECRET, &#123;</div>
              <div className="ml-4">expiresIn: "7d"</div>
              <div>&#125;)</div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <Badge variant="outline" className="mb-2">
              Перенаправление на фронтенд
            </Badge>
            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
              <div>const redirectUrl = </div>
              <div className="ml-4 text-indigo-600">`http://localhost:3000/auth/callback?token=$&#123;token&#125;`</div>
              <div>res.redirect(redirectUrl)</div>
            </div>
          </div>
          <div className="flex justify-center">
            <ArrowDown className="h-6 w-6 text-indigo-600" />
          </div>
        </CardContent>
      </Card>

      {/* Step 7: Frontend callback processes token */}
      <Card className="border-teal-200 bg-teal-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Шаг 7: Фронтенд обрабатывает токен в callback странице
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white p-4 rounded-lg border">
            <Badge variant="outline" className="mb-2">
              Файл: app/auth/callback/page.tsx
            </Badge>
            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
              <div>const urlParams = new URLSearchParams(window.location.search)</div>
              <div>const token = urlParams.get("token")</div>
              <div className="text-teal-600">localStorage.setItem("token", token)</div>
              <div className="text-teal-600">// Верификация токена через /api/auth/me</div>
              <div className="text-teal-600">router.push("/profile")</div>
            </div>
          </div>
          <div className="bg-yellow-100 p-3 rounded-lg">
            <p className="text-sm font-medium">⚠️ Проблема: Страница /auth/callback возвращает 404</p>
            <p className="text-sm text-gray-700 mt-1">
              Несмотря на то, что файл существует, Next.js не видит маршрут. Требуется перезапуск сервера.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle>Резюме: Ключевые URL и endpoints</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Backend Endpoints:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">GET</Badge>
                  <code>/api/auth/google</code> - Генерирует OAuth URL
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">GET</Badge>
                  <code>/api/auth/google/callback</code> - Обрабатывает callback от Google
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">GET</Badge>
                  <code>/api/auth/me</code> - Получает данные пользователя по токену
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">Frontend Routes:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Badge variant="outline">PAGE</Badge>
                  <code>/login</code> - Страница входа с кнопкой Google
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="outline">PAGE</Badge>
                  <code>/auth/callback</code> - Обработка токена (404 проблема)
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="outline">PAGE</Badge>
                  <code>/profile</code> - Профиль пользователя после входа
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
