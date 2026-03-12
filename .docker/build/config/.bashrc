# ~/.bashrc: Executed by bash for non-login shells.

# If not running interactively, don't do anything.
case $- in
    *i*) ;;
      *) return;;
esac

# Don't put duplicate lines or lines starting with a space in the history.
HISTCONTROL=ignoreboth

# Append to the history file instead of overwriting it.
shopt -s histappend

# Set history length.
HISTSIZE=1000
HISTFILESIZE=2000

# After each command, check the window size and update LINES and COLUMNS.
shopt -s checkwinsize

# Set a colored prompt (e.g., user@hostname:~/directory$) if the terminal supports it.
case "$TERM" in
    xterm|xterm-color|*-256color) color_prompt=yes;;
esac

if [ "$color_prompt" = yes ]; then
    PS1='\[\033[01;32m\]\u@\h\[\033[00m\]:\[\033[01;34m\]\w\[\033[00m\]\$ '
else
    PS1='\u@\h:\w\$ '
fi
unset color_prompt

# Source custom aliases if the file exists.
if [ -f ~/.bash_aliases ]; then
    . ~/.bash_aliases
fi
