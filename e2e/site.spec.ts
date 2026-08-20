import { expect, test } from '@playwright/test'

test('desktop opening frame has the approved brand hierarchy', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('피트니스 사업을')
  await expect(page.getByRole('link', { name: '무료 성장 진단' }).first()).toBeVisible()
  const styles = await page.locator('.hero').evaluate((hero) => {
    const heading = hero.querySelector('h1')!
    return {
      background: getComputedStyle(hero).backgroundColor,
      headingSize: Number.parseFloat(getComputedStyle(heading).fontSize),
    }
  })
  expect(styles.background).toBe('rgb(6, 20, 61)')
  expect(styles.headingSize).toBeGreaterThanOrEqual(64)
})

for (const width of [320, 360, 390, 430]) {
  test(`mobile ${width}px has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }))
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth)
  })
}

test('diagnostic preserves result when anonymous and exposes verified education link', async ({ page }) => {
  await page.goto('/#diagnostic')
  await page.getByRole('button', { name: /센터 대표/ }).click()
  for (let index = 0; index < 10; index += 1) {
    await page.getByRole('button', { name: '부분적으로 운영 중' }).click()
    await page.getByRole('button', { name: index === 9 ? '결과 보기' : '다음' }).click()
  }
  await expect(page.getByRole('heading', { name: /50점/ })).toBeVisible()
  const educationLink = page.getByRole('link', { name: /마케팅 교육 참가 신청/ })
  await expect(educationLink).toHaveAttribute('href', 'https://naver.me/5ajgXgSg')
})

test('reduced motion removes smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto')
})
