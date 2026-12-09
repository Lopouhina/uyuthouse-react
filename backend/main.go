package main

import (
	"fmt"
	"strings"
)

// Структура товара
type Product struct {
	ID       string
	Name     string
	Price    float64
	Category string
	InStock  bool
}

// Структура позиции корзины
type CartItem struct {
	Product  Product
	Quantity int
}

// Расчёт стоимости позиции корзины
func calculateItemTotal(price float64, quantity int) float64 {
	return price * float64(quantity)
}

// Расчёт общей стоимости корзины
func calculateCartTotal(cart []CartItem) float64 {
	total := 0.0

	for _, item := range cart {
		total += calculateItemTotal(
			item.Product.Price,
			item.Quantity,
		)
	}

	return total
}

// Проверка промокода
func getPromoDiscount(code string) float64 {
	code = strings.ToUpper(strings.TrimSpace(code))

	switch code {
	case "COZY10":
		return 10
	case "HOME15":
		return 15
	case "WELCOME20":
		return 20
	default:
		return 0
	}
}

// Расчёт суммы скидки
func calculateDiscount(total float64, percent float64) float64 {
	return total * percent / 100
}

// Расчёт итоговой стоимости заказа
func calculateFinalPrice(total float64, discount float64) float64 {
	return total - discount
}

// Добавление товара в корзину
func addToCart(cart []CartItem, product Product) []CartItem {
	if !product.InStock {
		return cart
	}

	for i := range cart {
		if cart[i].Product.ID == product.ID {
			cart[i].Quantity++
			return cart
		}
	}

	return append(cart, CartItem{
		Product:  product,
		Quantity: 1,
	})
}

// Уменьшение количества товара в корзине
func removeFromCart(cart []CartItem, productID string) []CartItem {
	for i := range cart {
		if cart[i].Product.ID == productID {
			cart[i].Quantity--

			if cart[i].Quantity <= 0 {
				return append(cart[:i], cart[i+1:]...)
			}

			return cart
		}
	}

	return cart
}

// Проверка наличия товара
func isInStock(product Product) bool {
	return product.InStock
}

// Расчёт средней оценки товара
func calculateAverageRating(ratings []int) float64 {
	if len(ratings) == 0 {
		return 0
	}

	sum := 0

	for _, rating := range ratings {
		sum += rating
	}

	return float64(sum) / float64(len(ratings))
}

// Фильтрация товаров по стоимости
func filterByPrice(products []Product, minPrice float64,
	maxPrice float64) []Product {

	var result []Product

	for _, product := range products {
		if product.Price >= minPrice &&
			product.Price <= maxPrice {
			result = append(result, product)
		}
	}

	return result
}

// Фильтрация товаров по категории
func filterByCategory(products []Product, category string) []Product {
	var result []Product

	for _, product := range products {
		if product.Category == category {
			result = append(result, product)
		}
	}

	return result
}

// Поиск товаров по названию
func searchProducts(products []Product, query string) []Product {
	var result []Product

	query = strings.ToLower(strings.TrimSpace(query))

	for _, product := range products {
		name := strings.ToLower(product.Name)

		if strings.Contains(name, query) {
			result = append(result, product)
		}
	}

	return result
}

// Вывод содержимого корзины
func printCart(cart []CartItem) {
	if len(cart) == 0 {
		fmt.Println("Корзина пуста")
		return
	}

	for _, item := range cart {
		fmt.Printf(
			"%s: %d шт. x %.2f руб. = %.2f руб.\n",
			item.Product.Name,
			item.Quantity,
			item.Product.Price,
			calculateItemTotal(
				item.Product.Price,
				item.Quantity,
			),
		)
	}
}

// Вывод списка товаров
func printProducts(products []Product) {
	if len(products) == 0 {
		fmt.Println("Товары не найдены")
		return
	}

	for _, product := range products {
		fmt.Printf(
			"%s — %.2f руб.\n",
			product.Name,
			product.Price,
		)
	}
}

func main() {
	products := []Product{
		{"item-1", "Мягкие домашние тапочки", 1190, "Текстиль", true},
		{"item-2", "Керамическая кружка", 790, "Кухня", true},
		{"item-3", "Настольная лампа", 2890, "Декор", true},
		{"item-4", "Вязаный плед", 3290, "Текстиль", true},
		{"item-5", "Декоративная подушка", 1490, "Текстиль", true},
		{"item-6", "Ароматическая свеча", 990, "Декор", true},
		{"item-7", "Стеклянная ваза", 1690, "Декор", true},
		{"item-8", "Деревянный поднос", 1290, "Кухня", true},
		{"item-9", "Корзина для хранения", 1990, "Декор", true},
	}

	fmt.Println("========================================")
	fmt.Println("       Интернет-магазин УютХаус")
	fmt.Println("       Бизнес-логика на Go")
	fmt.Println("========================================")

	// 1. Добавление товаров в корзину
	fmt.Println("\n1. Добавление товаров в корзину")

	var cart []CartItem

	cart = addToCart(cart, products[0])
	cart = addToCart(cart, products[0])
	cart = addToCart(cart, products[1])

	printCart(cart)

	// 2. Расчёт стоимости корзины
	fmt.Println("\n2. Расчёт стоимости корзины")

	total := calculateCartTotal(cart)

	fmt.Printf("Стоимость корзины: %.2f руб.\n", total)

	// 3. Проверка промокода
	fmt.Println("\n3. Проверка промокода")

	promoCode := "COZY10"
	percent := getPromoDiscount(promoCode)

	fmt.Println("Промокод:", promoCode)
	fmt.Printf("Размер скидки: %.0f%%\n", percent)

	// 4. Расчёт скидки и итоговой стоимости
	fmt.Println("\n4. Расчёт итоговой стоимости")

	discount := calculateDiscount(total, percent)
	finalPrice := calculateFinalPrice(total, discount)

	fmt.Printf("Сумма скидки: %.2f руб.\n", discount)
	fmt.Printf("Итого к оплате: %.2f руб.\n", finalPrice)

	// 5. Проверка неправильного промокода
	fmt.Println("\n5. Проверка неправильного промокода")

	invalidCode := "TEST123"

	if getPromoDiscount(invalidCode) == 0 {
		fmt.Println("Промокод недействителен:", invalidCode)
	}

	// 6. Уменьшение количества товара
	fmt.Println("\n6. Уменьшение количества товара")

	cart = removeFromCart(cart, "item-1")

	printCart(cart)

	fmt.Printf(
		"Новая стоимость корзины: %.2f руб.\n",
		calculateCartTotal(cart),
	)

	// 7. Проверка наличия товара
	fmt.Println("\n7. Проверка наличия товара")

	fmt.Println("Товар:", products[2].Name)

	if isInStock(products[2]) {
		fmt.Println("Товар в наличии")
	} else {
		fmt.Println("Товара нет в наличии")
	}

	// 8. Расчёт средней оценки
	fmt.Println("\n8. Расчёт средней оценки")

	ratings := []int{5, 4, 5, 5, 4}

	fmt.Println("Оценки покупателей:", ratings)

	fmt.Printf(
		"Средняя оценка: %.1f из 5\n",
		calculateAverageRating(ratings),
	)

	// 9. Фильтрация по цене
	fmt.Println("\n9. Фильтрация товаров по цене")
	fmt.Println("Диапазон: от 1000 до 2000 руб.")

	filteredProducts := filterByPrice(products, 1000, 2000)

	printProducts(filteredProducts)

	// 10. Фильтрация по категории
	fmt.Println("\n10. Фильтрация по категории")
	fmt.Println("Категория: Текстиль")

	categoryProducts := filterByCategory(products, "Текстиль")

	printProducts(categoryProducts)

	// 11. Поиск товара
	fmt.Println("\n11. Поиск товара")
	fmt.Println("Поисковый запрос: кружка")

	foundProducts := searchProducts(products, "кружка")

	printProducts(foundProducts)

	fmt.Println("\n========================================")
	fmt.Println("       Проверка логики завершена")
	fmt.Println("========================================")
}
