const SESSION_HEADER = { "x-session-id": "demo-session" };

function generateUniqueEmail() {
  return `testuser-${Date.now()}-${Math.random().toString(36).slice(2, 7)}@example.com`;
}

async function waitForApiResponse(page, urlPattern) {
  return page.waitForResponse((res) => res.url().includes(urlPattern) && res.ok());
}

async function clearCartViaApi(request, apiUrl) {
  return request.delete(`${apiUrl}/cart`, { headers: SESSION_HEADER });
}

async function addProductToCartViaApi(request, apiUrl, productId, quantity = 1) {
  return request.post(`${apiUrl}/cart`, {
    headers: SESSION_HEADER,
    data: { productId, quantity },
  });
}

function formatPrice(number) {
  return `$${number.toFixed(2)}`;
}

module.exports = {
  SESSION_HEADER,
  generateUniqueEmail,
  waitForApiResponse,
  clearCartViaApi,
  addProductToCartViaApi,
  formatPrice,
};
