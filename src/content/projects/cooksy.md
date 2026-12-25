---
title: Cooksy
summary: "An Android app for finding recipes by category or country. The ones you save stay on your phone, so they open without internet."
order: 3
featured: true
icon: phone
role: University project
timeline: "Nov 2025"
stack: [Kotlin, Jetpack Compose, Room, Hilt, Retrofit]
links:
  source: "https://github.com/Panhavoan-Kymeas/recipe-app-android-A1-B-KymeasPanhavoan"
architecture: [compose screen, viewmodel, repository, room + api]
highlight: 2
caption: "The repository decides whether a recipe comes from the phone or from the API."
example:
  label: "Opening a recipe offline"
  rows:
    - { name: "Saved to favorites", result: "Opens", ok: true }
    - { name: "Not saved", result: "Needs internet", ok: false }
---

## The problem

You find a recipe you like, and later you're in the kitchen with a bad connection. A favorites list that only remembers the recipe's name doesn't help much then.

Cooksy saves the whole recipe on the phone: the ingredients, the amounts and the instructions.

## My approach

### Let the database update the screen

A recipe can be saved from several screens, so they could easily disagree about what's a favorite. Tapping the heart on the home or explore screen only changes the database. Those screens watch the database, so the heart fills in when the data changes.

```kotlin title="FavoriteViewModel.kt (shortened)"
val favorites = repository.getFavorites()
    .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

fun toggleFavorite(meal: Meal) {
    viewModelScope.launch {
        if (repository.isFavorite(meal.id)) {
            repository.removeFavorite(meal)
        } else {
            repository.addFavorite(meal)
        }
    }
}
```

### Get all data through one class

The screens never talk to the API or the database themselves. They ask a repository, and it knows where the data lives. When you open a recipe, the app looks on the phone first and only calls the API if the recipe isn't saved.

## Results

The app has a short introduction on first launch, a home screen with suggestions, an explore screen with filters for category and country, a favorites list, and a page for each recipe with its ingredients, steps and, if there is one, a link to a video.

## What I'd change

- **Failed requests:** the recipe page doesn't handle a lost connection yet. It should show a message and a "Try again" button.
- **Loading once:** the home screen downloads the full recipe list three times. Once is enough.
- **Saving in one step:** a recipe and its ingredients are saved separately. They should be saved together or not at all.
- **Tests:** there are none yet. I'd start with the favorites logic.
