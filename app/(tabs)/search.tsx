import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";

import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { updateSearchCount } from "@/services/appwrite";
import useFetch from "@/services/usefetch";

import MovieDisplayCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import useDebounce from "@/hooks/useDebounce";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 500);

  const {
    data: movies = [],
    loading,
    error,
    refetch: loadMovies,
    reset,
  } = useFetch(() => fetchMovies({ query: debouncedQuery }), { autoFetch: false });

  const handleSearch = useCallback((text: string) => setSearchQuery(text), []);

  // Trigger fetch when debounced query changes
  useEffect(() => {
    const fetchAndTrack = async () => {
      if (!debouncedQuery) {
        reset();
        return;
      }

      await loadMovies();

      if (movies?.length! > 0 && movies?.[0]) {
        await updateSearchCount(debouncedQuery, movies[0]);
      }
    };

    fetchAndTrack();
  }, [debouncedQuery]);

  const renderItem = useCallback(({ item }: { item: Movie }) => <MovieDisplayCard {...item} />, []);

  const keyExtractor = useCallback((item: Movie) => item.id.toString(), []);

  const hasResults = !loading && !error && movies?.length! > 0 && debouncedQuery;

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full h-full" resizeMode="cover" />

      <FlatList
        className="px-5"
        data={movies}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <View>
            <View className="w-full flex-row justify-center mt-20 items-center">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>

            <View className="my-5">
              <SearchBar
                placeholder="Search for a movie"
                value={searchQuery}
                onChangeText={handleSearch}
              />
            </View>

            {loading && <ActivityIndicator size="large" color="#fff" className="my-3" />}

            {error && <Text className="text-red-400 px-5 my-3">Error: {error.message}</Text>}

            {hasResults && (
              <Text className="text-xl text-white font-bold mt-2">
                Search Results for <Text className="text-accent">{debouncedQuery}</Text>
              </Text>
            )}
          </View>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-400">
                {debouncedQuery ? "No movies found" : "Start typing to search for movies"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Search;
