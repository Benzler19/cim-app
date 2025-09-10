import React from "react"
const routes = [
    { key: '', name: "", path: "/issues", component: React.lazy(() => import("./views/issues"))},
    { key: '', name: "", path: "/device", component: React.lazy(() => import("./views/device"))},
    { key: '', name: "", path: "/history", component: React.lazy(() => import("./views/history"))},
    { key: '', name: "", path: "/location", component: React.lazy(() => import("./views/locations"))},
    { key: '', name: "", path: "/", component: React.lazy(() => import("./views/overview"))},
]
export default routes
