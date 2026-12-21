package main

import (
	"flag"
	"fmt"
)

func main() {
	flag.Usage = func() {
		fmt.Fprintln(flag.CommandLine.Output(), "Afterburn CLI — no sources connected.")
	}
	flag.Parse()
	flag.Usage()
}
