# Enable color support for `ls` and `grep` and add handy aliases.
if [ -x /usr/bin/dircolors ]; then
    alias ls='ls --color=auto'
    alias grep='grep --color=auto'
    alias fgrep='fgrep --color=auto'
    alias egrep='egrep --color=auto'
fi

alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'

alias npmi='npm install'
alias npmid='npm install --save-dev'
alias npmd='npm run dev'
alias npmb='npm run build'
alias npml='npm run lint'
alias npmlf='npm run lint:fix'
